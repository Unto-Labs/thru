use crate::abi::expr::ExprKind;
use crate::abi::resolved::{ResolvedType, ResolvedTypeKind, Size};
use crate::codegen::shared::ir::TypeIr;
use crate::codegen::ts_gen::{
    builder, emit_footprint_method, emit_from_array_method, emit_new_method, emit_type, runtime,
};
use std::collections::{BTreeMap, BTreeSet, HashMap};
use std::sync::Arc;

pub fn emit_functions(
    resolved_type: &ResolvedType,
    type_ir: Option<&TypeIr>,
    type_lookup: &BTreeMap<String, ResolvedType>,
) -> String {
    let mut output = String::new();

    /* Size-discriminated union classes carry their own sizing and validation. */
    if matches!(
        resolved_type.kind,
        ResolvedTypeKind::SizeDiscriminatedUnion { .. }
    ) || (matches!(resolved_type.kind, ResolvedTypeKind::Union { .. })
        && matches!(resolved_type.size, Size::Variable(_)))
    {
        return output;
    }

    /* Emit methods inside the class */
    output.push_str(&emit_footprint_method(resolved_type, type_ir, type_lookup));
    output.push_str(&emit_new_method(resolved_type, type_ir));
    output.push_str(&emit_from_array_method(resolved_type, type_ir));

    output
}

/* Module of a package holding the runtime helpers. */
const RUNTIME_MODULE: &str = "types.runtime";

/* First line of every generated TypeScript file. */
pub const TS_GENERATED_MARKER: &str = "/* Auto-generated TypeScript code */";

const TS_FILE_HEADER: &str = "/* Auto-generated TypeScript code */\n/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */\n\n";

/* One generated file of a package, named relative to its directory. */
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct TsFile {
    pub name: String,
    pub contents: String,
}

/* Ends a generated file with exactly one newline. */
fn finish_file(output: &mut String) {
    while output.ends_with("\n\n") {
        output.pop();
    }
    if !output.ends_with('\n') {
        output.push('\n');
    }
}

/* The identifiers `code` uses, outside string literals and comments (a type
named in an error message is not a use). Code inside a template literal's
`${...}` is scanned. */
fn identifiers(code: &str) -> BTreeSet<&str> {
    let mut out = BTreeSet::new();
    let bytes = code.as_bytes();
    let mut i = 0;
    /* Brace depth of each open `${`, innermost last. */
    let mut templates: Vec<usize> = Vec::new();
    let mut depth = 0usize;
    /* Skips a template literal's text from `i` up to its end or a `${`. */
    fn template_text(bytes: &[u8], mut i: usize) -> (usize, bool) {
        while i < bytes.len() {
            match bytes[i] {
                b'\\' => i += 2,
                b'`' => return (i + 1, false),
                b'$' if bytes.get(i + 1) == Some(&b'{') => return (i + 2, true),
                _ => i += 1,
            }
        }
        (i, false)
    }
    while i < bytes.len() {
        let c = bytes[i];
        if c.is_ascii_alphabetic() || c == b'_' || c == b'$' {
            let start = i;
            while i < bytes.len()
                && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_' || bytes[i] == b'$')
            {
                i += 1;
            }
            out.insert(&code[start..i]);
        } else if c.is_ascii_digit() {
            while i < bytes.len() && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_') {
                i += 1;
            }
        } else if c == b'"' || c == b'\'' {
            i += 1;
            while i < bytes.len() && bytes[i] != c && bytes[i] != b'\n' {
                i += if bytes[i] == b'\\' { 2 } else { 1 };
            }
            i += 1;
        } else if c == b'/' && bytes.get(i + 1) == Some(&b'/') {
            while i < bytes.len() && bytes[i] != b'\n' {
                i += 1;
            }
        } else if c == b'/' && bytes.get(i + 1) == Some(&b'*') {
            i = code[i + 2..]
                .find("*/")
                .map_or(bytes.len(), |end| i + 2 + end + 2);
        } else if c == b'`' {
            let (next, expression) = template_text(bytes, i + 1);
            i = next;
            if expression {
                templates.push(depth);
                depth += 1;
            }
        } else if c == b'{' {
            depth += 1;
            i += 1;
        } else if c == b'}' {
            depth = depth.saturating_sub(1);
            i += 1;
            if templates.last() == Some(&depth) {
                templates.pop();
                let (next, expression) = template_text(bytes, i);
                i = next;
                if expression {
                    templates.push(depth);
                    depth += 1;
                }
            }
        } else {
            i += 1;
        }
    }
    out
}

/* Fails when the type files' imports form a cycle, naming the types in it.
`imports[n]` are the indices of the types file `n` imports: the sibling types
type `n` refers to. Type containment has no cycles, so every file finishes
loading before any file that uses it; a cycle would make load order matter
(an `extends` or class constant reading another type at load time). */
pub fn check_type_file_cycles(names: &[&str], imports: &[BTreeSet<usize>]) -> Result<(), String> {
    /* 0 = unvisited, 1 = on the current path, 2 = done. */
    fn visit(
        n: usize,
        imports: &[BTreeSet<usize>],
        state: &mut [u8],
        path: &mut Vec<usize>,
    ) -> Option<Vec<usize>> {
        state[n] = 1;
        path.push(n);
        for &m in &imports[n] {
            if state[m] == 1 {
                let start = path.iter().position(|&p| p == m).unwrap();
                let mut cycle = path[start..].to_vec();
                cycle.push(m);
                return Some(cycle);
            }
            if state[m] == 0 {
                if let Some(cycle) = visit(m, imports, state, path) {
                    return Some(cycle);
                }
            }
        }
        path.pop();
        state[n] = 2;
        None
    }
    let mut state = vec![0u8; names.len()];
    for n in 0..names.len() {
        if state[n] == 0 {
            if let Some(cycle) = visit(n, imports, &mut state, &mut Vec::new()) {
                let chain: Vec<&str> = cycle.iter().map(|&i| names[i]).collect();
                return Err(format!(
                    "generated TypeScript type files would import each other in a cycle: {}",
                    chain.join(" -> ")
                ));
            }
        }
    }
    Ok(())
}

/* `runtime` with `export` before each top-level declaration. The template
keeps every top-level declaration, and nothing else, at column 0. */
fn export_top_level(runtime: &str) -> String {
    let mut out = String::with_capacity(runtime.len() + 4096);
    for line in runtime.split_inclusive('\n') {
        if ["type ", "const ", "let ", "function "]
            .iter()
            .any(|kw| line.starts_with(kw))
        {
            out.push_str("export ");
        }
        out.push_str(line);
    }
    out
}

/* Names a module exports, split into values and type-only names (imported
with `import type`, as `isolatedModules` requires of type-only re-exports). */
#[derive(Default)]
struct TopLevelNames {
    values: BTreeSet<String>,
    types: BTreeSet<String>,
}

impl TopLevelNames {
    fn add(&mut self, keyword: &str, rest: &str) {
        let name: String = rest
            .chars()
            .take_while(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '$')
            .collect();
        if name.is_empty() {
            return;
        }
        if keyword == "type" || keyword == "interface" {
            if !self.values.contains(&name) {
                self.types.insert(name);
            }
        } else {
            self.types.remove(&name);
            self.values.insert(name);
        }
    }

    /* The `export` declarations at column 0 of generated type code. */
    fn add_exports(&mut self, code: &str) {
        for line in code.lines() {
            let Some(decl) = line.strip_prefix("export ") else {
                continue;
            };
            let decl = decl.strip_prefix("abstract ").unwrap_or(decl);
            for keyword in [
                "class",
                "namespace",
                "const",
                "let",
                "function",
                "enum",
                "type",
                "interface",
            ] {
                if let Some(rest) = decl.strip_prefix(keyword).and_then(|r| r.strip_prefix(' ')) {
                    self.add(keyword, rest);
                    break;
                }
            }
        }
    }

    /* The top-level declarations of the runtime template. */
    fn of_runtime(runtime: &str) -> Self {
        let mut names = Self::default();
        for line in runtime.lines() {
            for keyword in ["type", "const", "let", "function"] {
                if let Some(rest) = line.strip_prefix(keyword).and_then(|r| r.strip_prefix(' ')) {
                    names.add(keyword, rest);
                    break;
                }
            }
        }
        names
    }

    /* Import statements for the names in `used` that `module` exports. */
    fn import_used(&self, used: &BTreeSet<&str>, module: &str) -> String {
        let mut out = String::new();
        let mut emit = |names: Vec<&String>, type_only: bool| {
            if names.is_empty() {
                return;
            }
            out.push_str(if type_only {
                "import type {\n"
            } else {
                "import {\n"
            });
            for name in names {
                out.push_str(&format!("  {},\n", name));
            }
            out.push_str(&format!("}} from \"./{}\";\n", module));
        };
        emit(
            self.types
                .iter()
                .filter(|n| used.contains(n.as_str()))
                .collect(),
            true,
        );
        emit(
            self.values
                .iter()
                .filter(|n| used.contains(n.as_str()))
                .collect(),
            false,
        );
        out
    }
}

pub struct TypeScriptCodeGenerator {
    options: TypeScriptCodeGeneratorOptions,
}

pub struct TypeScriptCodeGeneratorOptions {
    pub output_dir: String,
    pub emit_type_definitions: bool,
    pub emit_methods: bool,
    pub package_name: Option<String>,
    pub package_path: Option<String>,
    pub type_package_map: Option<Arc<HashMap<String, String>>>,
    pub package_path_map: Option<Arc<HashMap<String, String>>>,
}

impl Default for TypeScriptCodeGeneratorOptions {
    fn default() -> Self {
        Self {
            output_dir: ".".to_string(),
            emit_type_definitions: true,
            emit_methods: true,
            package_name: None,
            package_path: None,
            type_package_map: None,
            package_path_map: None,
        }
    }
}

impl TypeScriptCodeGenerator {
    pub fn new(options: TypeScriptCodeGeneratorOptions) -> Self {
        Self { options }
    }

    pub fn emit_code(
        self,
        resolved_types: &[(&ResolvedType, Option<TypeIr>)],
        all_types: Option<&[&ResolvedType]>,
    ) -> Result<Vec<TsFile>, String> {
        /* `sizeof(T)` / `alignof(T)` become constants in every expression the
        emitters read (counts, tags), as in the TypeScript IR. */
        let constants = type_constants(resolved_types, all_types);
        let folded: Vec<(ResolvedType, Option<TypeIr>)> = resolved_types
            .iter()
            .map(|(ty, ir)| (fold_type_constants(ty, &constants), ir.clone()))
            .collect();
        let folded_all: Option<Vec<ResolvedType>> = all_types.map(|all| {
            all.iter()
                .map(|ty| fold_type_constants(ty, &constants))
                .collect()
        });
        let folded_refs: Vec<(&ResolvedType, Option<TypeIr>)> =
            folded.iter().map(|(ty, ir)| (ty, ir.clone())).collect();
        let folded_all_refs: Option<Vec<&ResolvedType>> =
            folded_all.as_ref().map(|all| all.iter().collect());
        let resolved_types = folded_refs.as_slice();
        let all_types = folded_all_refs.as_deref();

        // Build type_lookup from all types (including imports) if available,
        // otherwise fall back to just the types in this package
        let mut type_lookup = BTreeMap::new();
        if let Some(all) = all_types {
            for resolved_type in all {
                type_lookup.insert(resolved_type.name.clone(), (*resolved_type).clone());
            }
        } else {
            for (resolved_type, _type_ir) in resolved_types {
                type_lookup.insert(resolved_type.name.clone(), (*resolved_type).clone());
            }
        }

        let mut builder_availability = BTreeMap::new();
        let mut builder_snippets = BTreeMap::new();
        for (resolved_type, type_ir) in resolved_types {
            if let Some(code) = builder::emit_builder(resolved_type, type_ir.as_ref()) {
                builder_availability.insert(resolved_type.name.clone(), true);
                builder_snippets.insert(resolved_type.name.clone(), code);
            } else {
                builder_availability.insert(resolved_type.name.clone(), false);
            }
        }

        /* One section per type: its classes, methods, builder and registrations. */
        let mut sections = Vec::with_capacity(resolved_types.len());
        for (resolved_type, type_ir) in resolved_types {
            let mut section = String::new();
            if self.options.emit_type_definitions {
                let has_builder = *builder_availability
                    .get(&resolved_type.name)
                    .unwrap_or(&false);
                let mut type_code = emit_type(
                    resolved_type,
                    type_ir.as_ref(),
                    has_builder,
                    &builder_availability,
                    &type_lookup,
                );

                if self.options.emit_methods {
                    let methods = emit_functions(resolved_type, type_ir.as_ref(), &type_lookup);
                    let namespace_marker = "\n}\n\nexport namespace";
                    let insert_pos = type_code
                        .rfind(namespace_marker)
                        .or_else(|| type_code.rfind('}'))
                        .unwrap_or(type_code.len());
                    type_code.insert_str(insert_pos, &methods);
                }

                section.push_str(&type_code);

                if let Some(builder_code) = builder_snippets.get(&resolved_type.name) {
                    section.push_str(builder_code);
                }

                section.push_str(&emit_type_registrations(resolved_type, type_ir.as_ref()));
            }
            sections.push(section);
        }

        self.emit_files(resolved_types, &sections)
    }

    /* The files of a package:

      types.runtime.ts   the runtime helpers, exported
      <TypeName>.ts      one per top-level type: its classes (nested ones
                         included), builder and registrations, importing the
                         runtime names and sibling types it uses
      types.ts           `export * from` every type file, in ABI order

    File names follow `ts_type_file_names`, which fails the package when two
    types would share a file. A type file imports only the sibling types its
    type refers to (`collect_typeref_dependencies`), never a type whose name
    merely appears in its code, and `check_type_file_cycles` fails the
    package if those references ever form a cycle. */
    fn emit_files(
        &self,
        resolved_types: &[(&ResolvedType, Option<TypeIr>)],
        sections: &[String],
    ) -> Result<Vec<TsFile>, String> {
        let runtime_source = runtime::emit_runtime_helpers();
        let mut files = Vec::with_capacity(sections.len() + 2);
        let mut runtime_file = String::from(TS_FILE_HEADER);
        runtime_file.push_str(&export_top_level(runtime_source));
        finish_file(&mut runtime_file);
        files.push(TsFile {
            name: format!("{}.ts", RUNTIME_MODULE),
            contents: runtime_file,
        });
        let runtime_names = TopLevelNames::of_runtime(runtime_source);

        let file_names = ts_type_file_names(resolved_types.iter().map(|(ty, _)| &ty.name))?;
        let modules: Vec<&String> = resolved_types
            .iter()
            .map(|(ty, _)| &file_names[&ty.name])
            .collect();
        let type_names: Vec<TopLevelNames> = sections
            .iter()
            .map(|section| {
                let mut names = TopLevelNames::default();
                names.add_exports(section);
                names
            })
            .collect();

        /* Each file's body and the sibling types it imports: the types in
        this package its type refers to. A name in the code that only equals
        a sibling's (a property such as `.Params` or `.length`) is not a
        reference. */
        let type_index: HashMap<&str, usize> = resolved_types
            .iter()
            .enumerate()
            .map(|(n, (ty, _))| (ty.name.as_str(), n))
            .collect();
        let mut bodies = Vec::with_capacity(sections.len());
        let mut imports: Vec<BTreeSet<usize>> = Vec::with_capacity(sections.len());
        for (n, section) in sections.iter().enumerate() {
            let this_type = [(resolved_types[n].0, resolved_types[n].1.clone())];
            let mut body = self.emit_imported_type_registrations(&this_type);
            body.push_str(section);
            let mut siblings = BTreeSet::new();
            collect_typeref_dependencies(resolved_types[n].0, &mut |type_name: &str| {
                if let Some(&sibling) = type_index.get(type_name) {
                    if sibling != n {
                        siblings.insert(sibling);
                    }
                }
            });
            imports.push(siblings);
            bodies.push(body);
        }
        let display: Vec<&str> = resolved_types
            .iter()
            .map(|(ty, _)| ty.name.as_str())
            .collect();
        check_type_file_cycles(&display, &imports)?;

        let mut barrel = String::from(TS_FILE_HEADER);
        for (n, body) in bodies.iter().enumerate() {
            let this_type = [(resolved_types[n].0, resolved_types[n].1.clone())];
            let used = identifiers(body);
            let mut file = String::from(TS_FILE_HEADER);
            file.push_str(&self.emit_imports_block(&this_type));
            let mut import_lines = runtime_names.import_used(&used, RUNTIME_MODULE);
            for &sibling in &imports[n] {
                import_lines.push_str(&type_names[sibling].import_used(&used, modules[sibling]));
            }
            if !import_lines.is_empty() {
                file.push_str(&import_lines);
                file.push('\n');
            }
            file.push_str(body);
            finish_file(&mut file);
            files.push(TsFile {
                name: format!("{}.ts", modules[n]),
                contents: file,
            });
            barrel.push_str(&format!("export * from \"./{}\";\n", modules[n]));
        }
        files.push(TsFile {
            name: "types.ts".to_string(),
            contents: barrel,
        });
        Ok(files)
    }

    /* Imports of the types this package uses from other packages, followed by
    a blank line, or nothing. */
    fn emit_imports_block(&self, resolved_types: &[(&ResolvedType, Option<TypeIr>)]) -> String {
        match self.emit_imports(resolved_types) {
            Some(imports) if !imports.is_empty() => imports + "\n",
            _ => String::new(),
        }
    }

    fn emit_imports(&self, resolved_types: &[(&ResolvedType, Option<TypeIr>)]) -> Option<String> {
        let current_package = self.options.package_name.as_deref()?;
        let current_path = self.options.package_path.as_deref()?;
        let type_package = self.options.type_package_map.as_ref()?;
        let package_paths = self.options.package_path_map.as_ref()?;

        let mut dep_packages: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
        for (resolved_type, _) in resolved_types {
            collect_typeref_dependencies(resolved_type, &mut |type_name: &str| {
                if let Some(package) = type_package.get(type_name) {
                    if package != current_package {
                        dep_packages
                            .entry(package.clone())
                            .or_default()
                            .insert(type_name.to_string());
                    }
                }
            });
        }

        if dep_packages.is_empty() {
            return Some(String::new());
        }

        let mut imports = String::new();
        for (package, symbols) in dep_packages {
            if let Some(dep_path) = package_paths.get(&package) {
                let module_path = relative_module_path(current_path, dep_path);
                let module = format!("{}/types", module_path);
                let join_symbols = symbols.into_iter().collect::<Vec<_>>().join(", ");
                imports.push_str(&format!(
                    "import {{ {} }} from \"{}\";\n",
                    join_symbols, module
                ));
            }
        }

        Some(imports)
    }

    fn emit_imported_type_registrations(
        &self,
        resolved_types: &[(&ResolvedType, Option<TypeIr>)],
    ) -> String {
        let Some(current_package) = self.options.package_name.as_deref() else {
            return String::new();
        };
        let Some(type_package) = self.options.type_package_map.as_ref() else {
            return String::new();
        };

        let mut imported_types = BTreeSet::new();
        for (resolved_type, _) in resolved_types {
            collect_typeref_dependencies(resolved_type, &mut |type_name: &str| {
                if matches!(type_package.get(type_name), Some(package) if package != current_package)
                {
                    imported_types.insert(type_name.to_string());
                }
            });
        }

        if imported_types.is_empty() {
            return String::new();
        }

        let mut output = String::new();
        for type_name in imported_types {
            output.push_str(&emit_type_registration_by_name(&type_name));
        }
        output
    }
}

fn emit_type_registrations(resolved_type: &ResolvedType, type_ir: Option<&TypeIr>) -> String {
    if type_ir.is_none() {
        return String::new();
    }

    emit_type_registration_by_name(&resolved_type.name)
}

fn emit_type_registration_by_name(name: &str) -> String {
    format!(
        "__tnRegisterFootprint(\"{name}\", (params) => {name}.__tnInvokeFootprint(params));\n\
__tnRegisterValidate(\"{name}\", (buffer, params) => {name}.__tnInvokeValidate(buffer, params));\n\
__tnRegisterDynamicValidate(\"{name}\", (buffer) => {{ const result = {name}.validate(buffer); const params = (result as {{ params?: Record<string, bigint> }}).params; return {{ ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }}; }});\n\n",
        name = name
    )
}

fn collect_typeref_dependencies<F>(ty: &ResolvedType, visitor: &mut F)
where
    F: FnMut(&str),
{
    match &ty.kind {
        ResolvedTypeKind::Struct { fields, .. } => {
            for field in fields {
                collect_typeref_dependencies(&field.field_type, visitor);
            }
        }
        ResolvedTypeKind::Enum { variants, .. } => {
            for variant in variants {
                collect_typeref_dependencies(&variant.variant_type, visitor);
            }
        }
        ResolvedTypeKind::Union { variants } => {
            for variant in variants {
                collect_typeref_dependencies(&variant.field_type, visitor);
            }
        }
        ResolvedTypeKind::Array { element_type, .. } => {
            collect_typeref_dependencies(element_type, visitor);
        }
        ResolvedTypeKind::SizeDiscriminatedUnion { variants } => {
            for variant in variants {
                collect_typeref_dependencies(&variant.variant_type, visitor);
            }
        }
        ResolvedTypeKind::TypeRef { target_name, .. } => {
            visitor(target_name);
        }
        _ => {}
    }
}

fn relative_module_path(from: &str, to: &str) -> String {
    let from_parts: Vec<&str> = from.split('/').collect();
    let to_parts: Vec<&str> = to.split('/').collect();
    let mut common = 0;
    while common < from_parts.len()
        && common < to_parts.len()
        && from_parts[common] == to_parts[common]
    {
        common += 1;
    }
    let mut rel_parts = Vec::new();
    for _ in common..from_parts.len() {
        rel_parts.push("..");
    }
    rel_parts.extend_from_slice(&to_parts[common..]);
    if rel_parts.is_empty() {
        ".".to_string()
    } else {
        rel_parts.join("/")
    }
}

/* (size if constant, alignment) per type name. */
type TypeConstants = HashMap<String, (Option<u64>, u64)>;

fn type_constants(
    resolved_types: &[(&ResolvedType, Option<TypeIr>)],
    all_types: Option<&[&ResolvedType]>,
) -> TypeConstants {
    let mut out = HashMap::new();
    let mut add = |ty: &ResolvedType| {
        let size = match ty.size {
            Size::Const(n) => Some(n),
            Size::Variable(_) => None,
        };
        out.insert(ty.name.clone(), (size, ty.alignment));
    };
    for (ty, _) in resolved_types {
        add(ty);
    }
    for ty in all_types.unwrap_or(&[]) {
        add(ty);
    }
    out
}

fn fold_expr_constants(expr: &ExprKind, constants: &TypeConstants) -> ExprKind {
    use crate::abi::expr::LiteralExpr;
    let f = |e: &ExprKind| Box::new(fold_expr_constants(e, constants));
    let mut out = expr.clone();
    match &mut out {
        ExprKind::Sizeof(e) => {
            if let Some((Some(size), _)) = constants.get(&e.type_name) {
                return ExprKind::Literal(LiteralExpr::U64(*size));
            }
        }
        ExprKind::Alignof(e) => {
            if let Some((_, align)) = constants.get(&e.type_name) {
                return ExprKind::Literal(LiteralExpr::U64(*align));
            }
        }
        ExprKind::Add(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Sub(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Mul(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Div(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Mod(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Pow(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::BitAnd(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::BitOr(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::BitXor(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::LeftShift(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::RightShift(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Eq(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Ne(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Lt(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Gt(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Le(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Ge(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::And(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Or(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::Xor(e) => (e.left, e.right) = (f(&e.left), f(&e.right)),
        ExprKind::BitNot(e) => e.operand = f(&e.operand),
        ExprKind::Neg(e) => e.operand = f(&e.operand),
        ExprKind::Not(e) => e.operand = f(&e.operand),
        ExprKind::Popcount(e) => e.operand = f(&e.operand),
        ExprKind::Literal(_) | ExprKind::FieldRef(_) => {}
    }
    out
}

/* A copy of `ty` whose expressions have `sizeof` / `alignof` folded. */
fn fold_type_constants(ty: &ResolvedType, constants: &TypeConstants) -> ResolvedType {
    let mut out = ty.clone();
    fold_kind_constants(&mut out.kind, constants);
    out
}

fn fold_kind_constants(kind: &mut ResolvedTypeKind, constants: &TypeConstants) {
    match kind {
        ResolvedTypeKind::Struct { fields, .. } => {
            for field in fields {
                fold_kind_constants(&mut field.field_type.kind, constants);
            }
        }
        ResolvedTypeKind::Union { variants } => {
            for variant in variants {
                fold_kind_constants(&mut variant.field_type.kind, constants);
            }
        }
        ResolvedTypeKind::Enum {
            tag_expression,
            variants,
            ..
        } => {
            *tag_expression = fold_expr_constants(tag_expression, constants);
            for variant in variants {
                fold_kind_constants(&mut variant.variant_type.kind, constants);
            }
        }
        ResolvedTypeKind::Array {
            element_type,
            size_expression,
            ..
        } => {
            *size_expression = fold_expr_constants(size_expression, constants);
            fold_kind_constants(&mut element_type.kind, constants);
        }
        ResolvedTypeKind::SizeDiscriminatedUnion { variants } => {
            for variant in variants {
                fold_kind_constants(&mut variant.variant_type.kind, constants);
            }
        }
        ResolvedTypeKind::Primitive { .. } | ResolvedTypeKind::TypeRef { .. } => {}
    }
}

/* Directories of the packages of one run (`a.b.c` -> `a/b/c`), by the rule
shared with the other backends (`shared::package_paths`): distinct packages
get distinct directories even on a case-insensitive file system
(`cases.Foo` -> `cases/Foo`, `cases.foo` -> `cases/foo_`). Segments keep
`[A-Za-z0-9_-]`; anything else becomes `_`. Imports between packages use
these directories (`package_path_map`). */
pub fn ts_package_paths<'p>(
    packages: impl IntoIterator<Item = &'p String>,
) -> std::collections::BTreeMap<String, Vec<String>> {
    use crate::codegen::shared::package_paths::{PathRules, package_paths};
    fn segment(s: &str) -> String {
        let out: String = s
            .chars()
            .map(|c| {
                if c.is_ascii_alphanumeric() || c == '_' || c == '-' {
                    c
                } else {
                    '_'
                }
            })
            .collect();
        if out.is_empty() { "_".to_string() } else { out }
    }
    package_paths(
        packages,
        &PathRules {
            segment,
            root_reserved: &[],
            child_reserved: &[],
        },
    )
}

/* File names (without `.ts`) of a package's type files: the type's name, with
`_` appended to a type named `types` (in any case), which would collide with
the package's own `types.ts`. Fails when two types would be written to the
same file on a case-insensitive file system, as names that differ only by
case are (`Foo`, `foo`), naming both. */
pub fn ts_type_file_names<'n>(
    names: impl IntoIterator<Item = &'n String>,
) -> Result<BTreeMap<String, String>, String> {
    let mut files = BTreeMap::new();
    /* Lower-cased file name -> the type that took it. */
    let mut taken: BTreeMap<String, &String> = BTreeMap::new();
    for name in names {
        /* Type names are identifiers; anything else becomes `_`. */
        let mut file: String = name
            .chars()
            .map(|c| {
                if c.is_ascii_alphanumeric() || c == '_' || c == '-' {
                    c
                } else {
                    '_'
                }
            })
            .collect();
        if file.is_empty() || file.eq_ignore_ascii_case("types") {
            file.push('_');
        }
        if let Some(other) = taken.insert(file.to_ascii_lowercase(), name) {
            let (first, second) = if other <= name {
                (other, name)
            } else {
                (name, other)
            };
            return Err(format!(
                "types `{}` and `{}` would both be written to `{}.ts` (TypeScript gets one file per type, and file names are compared ignoring case, as on macOS and Windows); rename one of them",
                first, second, file
            ));
        }
        files.insert(name.clone(), file);
    }
    Ok(files)
}

#[cfg(test)]
mod type_file_tests {
    use super::{check_type_file_cycles, identifiers};
    use std::collections::BTreeSet;

    fn edges(list: &[&[usize]]) -> Vec<BTreeSet<usize>> {
        list.iter().map(|e| e.iter().copied().collect()).collect()
    }

    #[test]
    fn containment_imports_pass() {
        /* Outer -> Middle -> Inner, Outer -> Inner: no cycle. */
        let names = ["Outer", "Middle", "Inner"];
        assert!(check_type_file_cycles(&names, &edges(&[&[1, 2], &[2], &[]])).is_ok());
    }

    #[test]
    fn an_import_cycle_fails_naming_the_types() {
        let names = ["Leaf", "A", "B", "C"];
        let err = check_type_file_cycles(&names, &edges(&[&[], &[2, 0], &[3], &[1]])).unwrap_err();
        assert!(err.contains("cycle"), "{err}");
        assert!(err.contains("A -> B -> C -> A"), "{err}");
        assert!(!err.contains("Leaf"), "{err}");

        let err = check_type_file_cycles(&["Self"], &edges(&[&[0]])).unwrap_err();
        assert!(err.contains("Self -> Self"), "{err}");
    }

    #[test]
    fn identifiers_skip_strings_and_comments() {
        let code = r#"
const a = Used.footprint(); // Comment
/* Block */ throw new Error("Quoted.method requires " + 'Single');
const t = `Text ${Inner.x + `${Deep.y}`} more Text`;
"#;
        let ids = identifiers(code);
        for used in ["Used", "Inner", "Deep", "a", "t"] {
            assert!(ids.contains(used), "{used} missing");
        }
        for unused in ["Comment", "Block", "Quoted", "Single", "Text", "more"] {
            assert!(!ids.contains(unused), "{unused} counted");
        }
    }
}
