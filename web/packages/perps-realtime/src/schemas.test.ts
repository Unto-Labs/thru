import { it, expect } from "vitest";
import { uint, integer, address, signatureSchema } from "./index.js";
import { encodeAddress, encodeSignature } from "@thru/sdk/helpers";
it("preserves max u64 and signed equity without accepting overflow or noncanonical integers", () => {
  expect(uint.parse("18446744073709551615")).toBe("18446744073709551615");
  expect(() => uint.parse("18446744073709551616")).toThrow();
  expect(() => uint.parse("-1")).toThrow();
  expect(integer.parse("-9007199254740993")).toBe("-9007199254740993");
  expect(() => integer.parse("-0")).toThrow();
  expect(() => uint.parse("01")).toThrow();
});
it("validates canonical checksummed identities", () => {
  const a = encodeAddress(new Uint8Array(32)),
    s = encodeSignature(new Uint8Array(64));
  expect(address.parse(a)).toBe(a);
  expect(signatureSchema.parse(s)).toBe(s);
  expect(() => address.parse(a.slice(0, -1) + "x")).toThrow();
  expect(() => signatureSchema.parse(s.slice(0, -1) + "x")).toThrow();
});
