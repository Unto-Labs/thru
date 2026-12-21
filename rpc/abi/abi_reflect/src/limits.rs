/* Bounds on decoding, so a hostile ABI or buffer cannot exhaust CPU, memory
 * or the stack. A type graph of zero-byte values (`T0` empty, each `Tn` two
 * references to `T(n-1)`) has a zero-byte footprint yet expands to 2^n
 * values, so the number of decoded values is budgeted per decode, not only
 * the bytes. The Go port (`sdks/go/abi/reflect/limits.go`) uses the same
 * values; it shares one description per type between values, so it has no
 * description budget. */

/// Deepest nesting of decoded values (each struct, field, type reference,
/// variant and element is one level).
pub const MAX_DECODE_DEPTH: usize = 256;

/// Values one decode may produce regardless of the buffer size.
pub const DECODE_VALUE_BASE: usize = 1 << 16;

/// Extra values allowed per byte of the buffer.
pub const DECODE_VALUES_PER_BYTE: usize = 8;

/// Bytes of type description (measured as JSON) one decode may copy, per
/// value it may produce. Every decoded value carries a copy of its type's
/// description, so without this a long ABI name repeated across values
/// turns a small buffer into gigabytes.
pub const DECODE_DESCRIPTION_BYTES_PER_VALUE: usize = 256;

/// Bytes of display cards (measured as JSON) one format may build, per byte
/// of the formatted value, and regardless of it. A card renders its struct's
/// fields again, and a struct with a display name nested in another renders
/// inside each enclosing card, so without this the cards of nested structs
/// repeat one array once per level. The cards of the repository's tests come
/// to at most 2.2 times their value. The Go port builds no cards.
pub const DISPLAY_BYTES_PER_VALUE_BYTE: usize = 4;
pub const DISPLAY_BYTES_BASE: usize = 1 << 16;

/// Bytes of decoded values (measured as JSON) the synthetic fields of one
/// format may copy, regardless of the value. A synthetic field that returns
/// a decoded value returns a copy, so without this 64 fields over one array
/// copy the array 64 times, at every level of nesting. Per byte of the
/// decoded value the allowance is `DISPLAY_BYTES_PER_VALUE_BYTE`.
pub const SYNTHETIC_COPY_BYTES_BASE: usize = 1 << 20;

/// Most IR nodes one validation may evaluate.
pub const MAX_IR_EVAL_STEPS: usize = 1 << 20;

/// Values a decode of `len` bytes may produce.
pub fn decode_value_budget(len: usize) -> usize {
    DECODE_VALUE_BASE.saturating_add(DECODE_VALUES_PER_BYTE.saturating_mul(len))
}

/// Bytes of display cards a format of a value of `len` JSON bytes may build.
pub fn display_budget(len: usize) -> usize {
    DISPLAY_BYTES_BASE.saturating_add(DISPLAY_BYTES_PER_VALUE_BYTE.saturating_mul(len))
}

/// Bytes of decoded values the synthetic fields of a format of a value of
/// `len` JSON bytes may copy.
pub fn synthetic_copy_budget(len: usize) -> usize {
    SYNTHETIC_COPY_BYTES_BASE.saturating_add(DISPLAY_BYTES_PER_VALUE_BYTE.saturating_mul(len))
}

/// Bytes of type description a decode of `len` bytes may copy.
pub fn decode_description_budget(len: usize) -> usize {
    decode_value_budget(len).saturating_mul(DECODE_DESCRIPTION_BYTES_PER_VALUE)
}

/// Values, type-description bytes and IR steps a decode may still use. The instructions packed into
/// one buffer share the budget of one decode of the whole buffer, so a stream
/// costs no more than a single value would.
pub(crate) struct DecodeBudget {
    pub(crate) values: usize,
    pub(crate) descriptions: usize,
    pub(crate) ir_steps: usize,
}

impl DecodeBudget {
    pub(crate) fn new(len: usize) -> Self {
        Self {
            values: decode_value_budget(len),
            descriptions: decode_description_budget(len),
            ir_steps: MAX_IR_EVAL_STEPS,
        }
    }
}
