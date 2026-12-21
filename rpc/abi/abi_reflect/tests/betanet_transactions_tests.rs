/* Real Betanet transactions, decoded the way explorers and wallets decode
them: the ABI as published on chain goes through the same steps as the WASM
manifest path (`abi_reflect_wasm::build_reflector_from_manifest`), then
`reflect_instruction` decodes the instruction data.

Fixtures (tests/fixtures/betanet): `tn_oracle_program.abi.yaml` is the oracle
ABI read from Betanet, and `transactions.json` holds instruction data read
from Betanet RPC. */

use abi_gen::abi::file::AbiFile;
use abi_gen::abi::resolved::TypeResolver;
use abi_reflect::value::{ReflectedValue, Value};
use abi_reflect::{format_reflection, ReflectError, Reflector, ReflectorConfig};
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::LazyLock;

fn abi_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("..")
}

fn fixture(name: &str) -> PathBuf {
    abi_dir()
        .join("abi_reflect/tests/fixtures/betanet")
        .join(name)
}

static TRANSACTIONS: LazyLock<serde_json::Value> = LazyLock::new(|| {
    let text = fs::read_to_string(fixture("transactions.json")).expect("read transactions.json");
    serde_json::from_str(&text).expect("parse transactions.json")
});

/* Instruction data of a fixture transaction. */
fn transaction(name: &str) -> Vec<u8> {
    let hex = TRANSACTIONS[name]["instruction_data"]
        .as_str()
        .unwrap_or_else(|| panic!("fixture transaction {name}"));
    (0..hex.len())
        .step_by(2)
        .map(|i| u8::from_str_radix(&hex[i..i + 2], 16).expect("hex"))
        .collect()
}

/* A reflector built from published ABI YAML, as the WASM manifest path builds it. */
fn reflector_from_published(yaml: &str) -> Reflector {
    let abi: AbiFile = serde_yml::from_str(yaml).expect("published ABI parses");
    let root_types = abi.root_types().clone();
    let mut resolver = TypeResolver::new();
    for typedef in abi.types {
        resolver.add_typedef(typedef);
    }
    resolver.resolve_all().expect("published ABI resolves");
    Reflector::with_root_types(resolver, ReflectorConfig::default(), root_types)
        .expect("reflector builds")
}

/* A type-library ABI in its published (flattened) form. */
fn publish(path: &Path) -> String {
    abi_gen::cmds::common::prepare_for_publish(
        path,
        &[abi_dir().join("type-library")],
        "betanet",
        false,
    )
    .unwrap_or_else(|err| panic!("prepare {} for publish: {err:#}", path.display()))
}

fn type_library(name: &str) -> Reflector {
    reflector_from_published(&publish(&abi_dir().join("type-library").join(name)))
}

static PERP: LazyLock<Reflector> = LazyLock::new(|| type_library("tn_perp_program.abi.yaml"));

fn field<'a>(value: &'a ReflectedValue, name: &str) -> &'a ReflectedValue {
    let value = match &value.value {
        Value::TypeRef { value, .. } => value,
        _ => value,
    };
    value
        .get_struct_field(name)
        .unwrap_or_else(|| panic!("missing field {name}"))
}

fn variant(value: &ReflectedValue) -> &str {
    let Value::Enum { variant_name, .. } = &field(value, "payload").value else {
        panic!("expected enum payload");
    };
    variant_name
}

/* The instruction data of each call a multicall makes, decoded with the
multicall ABI as explorers decode it. */
fn multicall_calls(data: &[u8]) -> Vec<Vec<u8>> {
    let multicall = type_library("tn_multicall.abi.yaml")
        .reflect_instruction(data)
        .expect("multicall decodes");
    let Value::Array { elements } = &field(&multicall, "calls").value else {
        panic!("expected calls");
    };
    elements
        .iter()
        .map(|call| {
            let Value::Array { elements } = &field(call, "data").value else {
                panic!("expected call data");
            };
            elements
                .iter()
                .map(|byte| match &byte.value {
                    Value::Primitive(prim) => prim.to_u64().expect("u8") as u8,
                    other => panic!("expected a byte, got {other:?}"),
                })
                .collect()
        })
        .collect()
}

/* The oracle ABI types its computed fields with `type-ref` return types
(`time` is a `Timestamp`, `feed` a `Pubkey`). A decoder that cannot read them
rejects the whole ABI, so no oracle instruction decodes. */
#[test]
fn betanet_oracle_report_decodes_with_the_published_oracle_abi() {
    let abi = fs::read_to_string(fixture("tn_oracle_program.abi.yaml")).expect("read oracle ABI");
    let oracle = reflector_from_published(&abi);

    let report = transaction("oracle_report");
    let calls = multicall_calls(&report);
    assert_eq!(calls.len(), 3);

    let mut times = Vec::new();
    for data in calls {
        let reflected = oracle
            .reflect_instruction(&data)
            .expect("oracle instruction decodes");
        assert_eq!(variant(&reflected), "post_update");

        let formatted = format_reflection(&reflected);
        let card = formatted
            .display
            .iter()
            .find(|card| card.type_name == "PostPriceUpdateArgs")
            .expect("price update card");
        let time = card
            .rows
            .iter()
            .find(|row| row.name == "time")
            .expect("time row");
        assert_eq!(time.status, "ok");
        assert_eq!(time.kind, "time");
        assert_eq!(time.return_type.as_deref(), Some("Timestamp"));
        times.push(time.value.clone().expect("time value"));
    }
    assert_eq!(times[0], "2026-12-04T22:14:08+00:00");
}

/* Every type-library ABI with computed fields loads from its published form,
the form explorers and wallets read on chain, and keeps those fields. */
#[test]
fn type_library_abis_with_computed_fields_load_as_published() {
    let mut checked = Vec::new();
    let mut entries: Vec<_> = fs::read_dir(abi_dir().join("type-library"))
        .expect("read type-library")
        .map(|entry| entry.expect("dir entry").path())
        .filter(|path| path.to_string_lossy().ends_with(".abi.yaml"))
        .collect();
    entries.sort();

    for path in entries {
        let source = fs::read_to_string(&path).expect("read ABI");
        if !source.contains("type: synthetic") {
            continue;
        }
        let reflector = reflector_from_published(&publish(&path));
        let synthetic: usize = reflector
            .get_type_names()
            .iter()
            .filter_map(|name| reflector.resolver().display_for_type(name))
            .map(|display| display.synthetic.len())
            .sum();
        let name = path.file_name().unwrap().to_string_lossy().to_string();
        assert!(
            synthetic > 0,
            "{name} lost its computed fields when published"
        );
        checked.push(name);
    }
    assert!(
        checked
            .iter()
            .any(|name| name == "tn_oracle_program.abi.yaml"),
        "checked: {checked:?}"
    );
}

/* The perp program, like the CLOB, runs every instruction packed into its
buffer: a market_record, then the operations. Each one is decoded and shown. */
#[test]
fn betanet_perp_transactions_decode_every_packed_instruction() {
    for (name, expected) in [
        (
            "perp_cancel_one",
            &["market_record", "modify_order_entry"][..],
        ),
        (
            "perp_three_bids",
            &[
                "market_record",
                "create_order_entry",
                "create_order_entry",
                "create_order_entry",
            ][..],
        ),
        (
            "perp_cancel_all",
            &[
                "market_record",
                "modify_order_entry",
                "modify_order_entry",
                "modify_order_entry",
                "modify_order_entry",
            ][..],
        ),
    ] {
        let data = transaction(name);
        let reflected = PERP
            .reflect_instruction(&data)
            .unwrap_or_else(|err| panic!("{name}: {err}"));
        let Value::Array { elements } = &reflected.value else {
            panic!(
                "{name}: expected one value per instruction, got {:?}",
                reflected.value
            );
        };
        let variants: Vec<&str> = elements.iter().map(variant).collect();
        assert_eq!(variants, expected, "{name}");
        assert_eq!(reflected.type_info.name, "PerpInstruction[]");
        assert_eq!(reflected.type_info.size, Some(data.len() as u64));

        let formatted = format_reflection(&reflected);
        assert_eq!(formatted.kind.as_deref(), Some("array"));
        assert_eq!(
            formatted.value.as_array().map(Vec::len),
            Some(expected.len())
        );
    }
}

/* Bytes that do not decode as a whole instruction still fail the decode, so
a preview never shows part of what the program runs. */
#[test]
fn betanet_perp_transaction_missing_a_byte_does_not_decode() {
    let mut data = transaction("perp_cancel_one");
    data.pop();
    match PERP.reflect_instruction(&data).unwrap_err() {
        ReflectError::TrailingBytes {
            type_name,
            consumed,
            available,
        } => {
            assert_eq!(type_name, "PerpInstruction");
            assert_eq!(consumed, Some(32));
            assert_eq!(available, 63);
        }
        other => panic!("unexpected error: {other:?}"),
    }
}
