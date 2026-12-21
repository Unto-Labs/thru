use super::derived::DerivedParams;
use crate::errors::{ReflectError, ReflectResult};
use crate::limits::{MAX_DECODE_DEPTH, MAX_IR_EVAL_STEPS};
use abi_gen::codegen::shared::ir::{
    CallNestedNode, IrArgument, IrNode, LayoutIr, SwitchNode, TypeIr,
};
use std::cell::Cell;
use std::collections::BTreeMap;

/// Shared parameter map passed into the IR interpreter.
pub type ParamMap = BTreeMap<String, u128>;

/// Result of validating a type via the IR interpreter.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct IrValidationResult {
    pub bytes_consumed: u128,
}

/// Evaluates layout IR nodes and enforces overflow/parameter safety.
pub struct IrInterpreter<'a> {
    layout_ir: &'a LayoutIr,
    ir_index: &'a BTreeMap<String, usize>,
    derived: Option<&'a DerivedParams>,
    /* Nodes evaluated by the current validation and the nesting depth */
    steps: Cell<usize>,
    depth: Cell<usize>,
    /* Most nodes one validation may evaluate */
    step_limit: usize,
}

impl<'a> IrInterpreter<'a> {
    pub fn new(layout_ir: &'a LayoutIr, ir_index: &'a BTreeMap<String, usize>) -> Self {
        Self {
            layout_ir,
            ir_index,
            derived: None,
            steps: Cell::new(0),
            depth: Cell::new(0),
            step_limit: MAX_IR_EVAL_STEPS,
        }
    }

    /// Also compute derived parameters (computed enum tags) a type's IR
    /// reads when the caller did not supply them.
    pub fn with_derived_params(
        layout_ir: &'a LayoutIr,
        ir_index: &'a BTreeMap<String, usize>,
        derived: &'a DerivedParams,
    ) -> Self {
        Self {
            derived: Some(derived),
            ..Self::new(layout_ir, ir_index)
        }
    }

    /// Let each validation evaluate at most `limit` nodes.
    pub(crate) fn with_step_limit(mut self, limit: usize) -> Self {
        self.step_limit = limit;
        self
    }

    /// Nodes the last validation evaluated.
    pub(crate) fn steps_used(&self) -> usize {
        self.steps.get()
    }

    fn fill_derived(&self, type_name: &str, params: &mut ParamMap) -> ReflectResult<()> {
        let Some(specs) = self.derived.and_then(|derived| derived.get(type_name)) else {
            return Ok(());
        };
        for (name, expr) in specs {
            if params.contains_key(name) {
                continue;
            }
            let value = expr.eval(params, type_name)?;
            params.insert(name.clone(), value as u128);
        }
        Ok(())
    }

    pub fn validate(
        &self,
        type_ir: &TypeIr,
        buffer_len: usize,
        params: &ParamMap,
    ) -> ReflectResult<IrValidationResult> {
        self.steps.set(0);
        self.depth.set(0);
        let mut effective_params = params.clone();
        effective_params
            .entry("__buffer_size".into())
            .or_insert(buffer_len as u128);
        self.fill_derived(&type_ir.type_name, &mut effective_params)?;
        let ctx = EvalContext {
            type_name: &type_ir.type_name,
            params: &effective_params,
        };
        let required = self.eval_node(&type_ir.root, &ctx)?;
        let available = buffer_len as u64;
        if required > available as u128 {
            return Err(ReflectError::BufferTooSmall {
                type_name: type_ir.type_name.clone(),
                required,
                available,
            });
        }
        Ok(IrValidationResult {
            bytes_consumed: required,
        })
    }

    /* Evaluate one node, within the step and depth limits */
    fn eval_node(&self, node: &IrNode, ctx: &EvalContext<'_>) -> ReflectResult<u128> {
        let limit = |reason: String| ReflectError::LimitExceeded {
            type_name: ctx.type_name.to_string(),
            reason,
        };
        if self.depth.get() >= MAX_DECODE_DEPTH {
            return Err(limit(format!(
                "nesting deeper than {MAX_DECODE_DEPTH} levels"
            )));
        }
        if self.steps.get() >= self.step_limit {
            return Err(limit(format!(
                "more than {} IR evaluation steps",
                self.step_limit
            )));
        }
        self.steps.set(self.steps.get() + 1);
        self.depth.set(self.depth.get() + 1);
        let result = self.eval_node_unbounded(node, ctx);
        self.depth.set(self.depth.get() - 1);
        result
    }

    fn eval_node_unbounded(&self, node: &IrNode, ctx: &EvalContext<'_>) -> ReflectResult<u128> {
        match node {
            IrNode::Const(const_node) => Ok(const_node.value as u128),
            IrNode::ZeroSize { .. } => Ok(0),
            IrNode::FieldRef(field) => {
                let name = field.parameter.as_ref().unwrap_or(&field.path).to_string();
                ctx.params
                    .get(&name)
                    .copied()
                    .ok_or_else(|| ReflectError::MissingIrParameter {
                        type_name: ctx.type_name.to_string(),
                        parameter: name,
                    })
            }
            IrNode::AddChecked(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_add(left, right, ctx.type_name)
            }
            IrNode::SubChecked(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_sub(left, right, ctx.type_name)
            }
            IrNode::MulChecked(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_mul(left, right, ctx.type_name)
            }
            IrNode::DivChecked(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_div(left, right, ctx.type_name)
            }
            IrNode::ModChecked(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_mod(left, right, ctx.type_name)
            }
            IrNode::BitAnd(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                Ok(left & right)
            }
            IrNode::BitOr(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                Ok(left | right)
            }
            IrNode::BitXor(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                Ok(left ^ right)
            }
            IrNode::LeftShift(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_left_shift(left, right, ctx.type_name)
            }
            IrNode::RightShift(node) => {
                let left = self.eval_node(&node.left, ctx)?;
                let right = self.eval_node(&node.right, ctx)?;
                checked_right_shift(left, right, ctx.type_name)
            }
            IrNode::AlignUp(node) => {
                let inner = self.eval_node(&node.node, ctx)?;
                align_up(inner, node.alignment, ctx.type_name)
            }
            IrNode::Switch(node) => self.eval_switch(node, ctx),
            IrNode::CallNested(node) => self.eval_call(node, ctx),
            IrNode::SumOverArray(_node) => {
                /* Jagged arrays cannot be evaluated without actual data.
                The size must be computed by iterating over elements. */
                Err(ReflectError::UnsupportedOperation {
                    operation: "SumOverArray IR evaluation".to_string(),
                    reason: "Jagged arrays require iteration over actual data".to_string(),
                })
            }
        }
    }

    fn eval_switch(&self, node: &SwitchNode, ctx: &EvalContext<'_>) -> ReflectResult<u128> {
        let tag_value =
            ctx.params
                .get(&node.tag)
                .copied()
                .ok_or_else(|| ReflectError::MissingIrParameter {
                    type_name: ctx.type_name.to_string(),
                    parameter: node.tag.clone(),
                })?;
        /* A tag past u64 matches no case (rather than its truncation). */
        if let Ok(tag_number) = u64::try_from(tag_value) {
            for case in &node.cases {
                if case.tag_value == tag_number {
                    return self.eval_node(&case.node, ctx);
                }
            }
        }
        if let Some(default) = &node.default {
            return self.eval_node(default, ctx);
        }
        Err(ReflectError::InvalidTagValue {
            type_name: ctx.type_name.to_string(),
            tag: node.tag.clone(),
            value: tag_value,
        })
    }

    fn eval_call(&self, node: &CallNestedNode, ctx: &EvalContext<'_>) -> ReflectResult<u128> {
        let mut nested_params = self.collect_arguments(&node.arguments, ctx)?;
        let nested_type = self.lookup_type(&node.type_name)?;
        for param in &nested_type.parameters {
            if !nested_params.contains_key(&param.name) {
                if let Some(value) = ctx.params.get(&param.name) {
                    nested_params.insert(param.name.clone(), *value);
                }
            }
        }
        self.fill_derived(&nested_type.type_name, &mut nested_params)?;
        let nested_ctx = EvalContext {
            type_name: &nested_type.type_name,
            params: &nested_params,
        };
        self.eval_node(&nested_type.root, &nested_ctx)
    }

    fn collect_arguments(
        &self,
        args: &[IrArgument],
        ctx: &EvalContext<'_>,
    ) -> ReflectResult<ParamMap> {
        let mut map = ParamMap::new();
        for arg in args {
            let value = ctx.params.get(&arg.value).copied().ok_or_else(|| {
                ReflectError::MissingIrParameter {
                    type_name: ctx.type_name.to_string(),
                    parameter: arg.value.clone(),
                }
            })?;
            map.insert(arg.name.clone(), value);
        }
        Ok(map)
    }

    fn lookup_type(&self, type_name: &str) -> ReflectResult<&TypeIr> {
        self.ir_index
            .get(type_name)
            .and_then(|idx| self.layout_ir.types.get(*idx))
            .ok_or_else(|| ReflectError::UnknownType {
                type_name: type_name.to_string(),
            })
    }
}

struct EvalContext<'a> {
    type_name: &'a str,
    params: &'a ParamMap,
}

fn checked_add(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    left.checked_add(right)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "addition",
        })
}

fn checked_sub(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    left.checked_sub(right)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "subtraction",
        })
}

fn checked_mul(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    left.checked_mul(right)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "multiplication",
        })
}

fn checked_div(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    left.checked_div(right)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "division",
        })
}

fn checked_mod(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    left.checked_rem(right)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "modulo",
        })
}

fn checked_left_shift(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    let shift = u32::try_from(right).map_err(|_| ReflectError::ArithmeticOverflow {
        type_name: type_name.to_string(),
        op: "left shift",
    })?;
    left.checked_shl(shift)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "left shift",
        })
}

fn checked_right_shift(left: u128, right: u128, type_name: &str) -> ReflectResult<u128> {
    let shift = u32::try_from(right).map_err(|_| ReflectError::ArithmeticOverflow {
        type_name: type_name.to_string(),
        op: "right shift",
    })?;
    left.checked_shr(shift)
        .ok_or_else(|| ReflectError::ArithmeticOverflow {
            type_name: type_name.to_string(),
            op: "right shift",
        })
}

fn align_up(value: u128, alignment: u64, type_name: &str) -> ReflectResult<u128> {
    if alignment <= 1 {
        return Ok(value);
    }
    let align = alignment as u128;
    let remainder = value % align;
    if remainder == 0 {
        return Ok(value);
    }
    let delta = align - remainder;
    checked_add(value, delta, type_name)
}

#[cfg(test)]
mod tests {
    use super::*;
    use abi_gen::codegen::shared::ir::{
        BinaryOpNode, ConstNode, FieldRefNode, IrParameter, NodeMetadata,
    };

    fn layout_with_types(types: Vec<TypeIr>) -> (LayoutIr, BTreeMap<String, usize>) {
        let mut index = BTreeMap::new();
        for (idx, ty) in types.iter().enumerate() {
            index.insert(ty.type_name.clone(), idx);
        }
        (LayoutIr::new(types), index)
    }

    #[test]
    fn call_nested_reuses_parent_params() {
        let child = TypeIr {
            type_name: "Child".into(),
            alignment: 1,
            root: IrNode::AddChecked(BinaryOpNode {
                left: Box::new(IrNode::FieldRef(FieldRefNode {
                    path: "count".into(),
                    parameter: Some("count".into()),
                    meta: NodeMetadata::default(),
                })),
                right: Box::new(IrNode::FieldRef(FieldRefNode {
                    path: "items_len".into(),
                    parameter: Some("items_len".into()),
                    meta: NodeMetadata::default(),
                })),
                meta: NodeMetadata::default(),
            }),
            parameters: vec![
                IrParameter {
                    name: "count".into(),
                    description: None,
                    derived: false,
                },
                IrParameter {
                    name: "items_len".into(),
                    description: None,
                    derived: false,
                },
            ],
        };

        let parent = TypeIr {
            type_name: "Parent".into(),
            alignment: 1,
            root: IrNode::AddChecked(BinaryOpNode {
                left: Box::new(IrNode::Const(ConstNode {
                    value: 4,
                    meta: NodeMetadata::default(),
                })),
                right: Box::new(IrNode::CallNested(CallNestedNode {
                    type_name: "Child".into(),
                    arguments: vec![IrArgument {
                        name: "count".into(),
                        value: "count".into(),
                    }],
                    meta: NodeMetadata::default(),
                })),
                meta: NodeMetadata::default(),
            }),
            parameters: vec![
                IrParameter {
                    name: "count".into(),
                    description: None,
                    derived: false,
                },
                IrParameter {
                    name: "items_len".into(),
                    description: None,
                    derived: false,
                },
            ],
        };

        let (layout, index) = layout_with_types(vec![parent.clone(), child]);
        let interpreter = IrInterpreter::new(&layout, &index);
        let mut params = ParamMap::new();
        params.insert("count".into(), 2);
        params.insert("items_len".into(), 10);
        let result = interpreter
            .validate(&parent, 64, &params)
            .expect("validate");
        assert_eq!(result.bytes_consumed, 4 + 12);
    }

    #[test]
    fn sub_checked_uses_runtime_params_and_rejects_underflow() {
        let ty = TypeIr {
            type_name: "Tail".into(),
            alignment: 1,
            root: IrNode::SubChecked(BinaryOpNode {
                left: Box::new(IrNode::FieldRef(FieldRefNode {
                    path: "__buffer_size".into(),
                    parameter: Some("__buffer_size".into()),
                    meta: NodeMetadata::default(),
                })),
                right: Box::new(IrNode::Const(ConstNode {
                    value: 16,
                    meta: NodeMetadata::default(),
                })),
                meta: NodeMetadata::default(),
            }),
            parameters: vec![IrParameter {
                name: "__buffer_size".into(),
                description: None,
                derived: false,
            }],
        };

        let (layout, index) = layout_with_types(vec![ty.clone()]);
        let interpreter = IrInterpreter::new(&layout, &index);
        let mut params = ParamMap::new();
        params.insert("__buffer_size".into(), 32);
        let result = interpreter.validate(&ty, 32, &params).expect("validate");
        assert_eq!(result.bytes_consumed, 16);

        params.insert("__buffer_size".into(), 8);
        let err = interpreter
            .validate(&ty, 32, &params)
            .expect_err("underflow should fail");
        assert!(matches!(err, ReflectError::ArithmeticOverflow { .. }));
    }

    #[test]
    fn validate_injects_buffer_size_param() {
        let ty = TypeIr {
            type_name: "ArenaTail".into(),
            alignment: 1,
            root: IrNode::SubChecked(BinaryOpNode {
                left: Box::new(IrNode::FieldRef(FieldRefNode {
                    path: "__buffer_size".into(),
                    parameter: None,
                    meta: NodeMetadata::default(),
                })),
                right: Box::new(IrNode::Const(ConstNode {
                    value: 16,
                    meta: NodeMetadata::default(),
                })),
                meta: NodeMetadata::default(),
            }),
            parameters: vec![],
        };

        let (layout, index) = layout_with_types(vec![ty.clone()]);
        let interpreter = IrInterpreter::new(&layout, &index);
        let params = ParamMap::new();
        let result = interpreter.validate(&ty, 32, &params).expect("validate");
        assert_eq!(result.bytes_consumed, 16);

        let mut params = ParamMap::new();
        params.insert("__buffer_size".into(), 48);
        let result = interpreter
            .validate(&ty, 64, &params)
            .expect("validate explicit override");
        assert_eq!(result.bytes_consumed, 32);
    }
}
