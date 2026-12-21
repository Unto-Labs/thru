/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
  __TnVariantSelectorResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCreateVariantSelector,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnMaybeCallBuilder,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnTagEquals,
  __tnToBigInt,
  __tnU64,
  __tnU64Op,
  __tnU64Unary,
  __tnValidateIrTree,
} from "./types.runtime";
import {
  CloseAbiExternalArgs,
} from "./CloseAbiExternalArgs";
import {
  CloseAbiOfficialArgs,
} from "./CloseAbiOfficialArgs";
import {
  CreateMetaOfficialEphemeralArgs,
} from "./CreateMetaOfficialEphemeralArgs";
import {
  FinalizeAbiExternalArgs,
} from "./FinalizeAbiExternalArgs";
import {
  FinalizeAbiOfficialArgs,
} from "./FinalizeAbiOfficialArgs";
import {
  UpgradeAbiExternalArgs,
} from "./UpgradeAbiExternalArgs";
import {
  UpgradeAbiOfficialArgs,
} from "./UpgradeAbiOfficialArgs";
import {
  CreateAbiExternalEphemeralArgs,
} from "./CreateAbiExternalEphemeralArgs";
import {
  CreateAbiOfficialEphemeralArgs,
} from "./CreateAbiOfficialEphemeralArgs";
import {
  CreateMetaExternalEphemeralArgs,
} from "./CreateMetaExternalEphemeralArgs";
import {
  GovernedAbiArgs,
} from "./GovernedAbiArgs";
import {
  CreateAbiExternalPermanentArgs,
} from "./CreateAbiExternalPermanentArgs";
import {
  CreateAbiOfficialPermanentArgs,
} from "./CreateAbiOfficialPermanentArgs";
import {
  CreateMetaExternalPermanentArgs,
} from "./CreateMetaExternalPermanentArgs";
import {
  CreateMetaOfficialPermanentArgs,
} from "./CreateMetaOfficialPermanentArgs";
import {
  GovernedAbiCreatePermanentArgs,
} from "./GovernedAbiCreatePermanentArgs";

/* ----- TYPE DEFINITION FOR AbiManagerInstruction ----- */

const __tn_ir_AbiManagerInstruction = {
  typeName: "AbiManagerInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class AbiManagerInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): AbiManagerInstruction_payload_Inner {
    return new AbiManagerInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AbiManagerInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["discriminant"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 0)) descriptor = { name: "create_meta_official_permanent", tag: 0, payloadSize: null };
      if (__tnTagEquals(tag, 1)) descriptor = { name: "create_meta_official_ephemeral", tag: 1, payloadSize: 6 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "create_meta_external_permanent", tag: 2, payloadSize: null };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "create_meta_external_ephemeral", tag: 3, payloadSize: 68 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "create_abi_official_permanent", tag: 4, payloadSize: null };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "create_abi_official_ephemeral", tag: 5, payloadSize: 50 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "create_abi_external_permanent", tag: 6, payloadSize: null };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "create_abi_external_ephemeral", tag: 7, payloadSize: 48 };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "upgrade_abi_official", tag: 8, payloadSize: 50 };
      if (__tnTagEquals(tag, 9)) descriptor = { name: "upgrade_abi_external", tag: 9, payloadSize: 48 };
      if (__tnTagEquals(tag, 10)) descriptor = { name: "close_abi_official", tag: 10, payloadSize: 8 };
      if (__tnTagEquals(tag, 11)) descriptor = { name: "close_abi_external", tag: 11, payloadSize: 6 };
      if (__tnTagEquals(tag, 12)) descriptor = { name: "finalize_abi_official", tag: 12, payloadSize: 8 };
      if (__tnTagEquals(tag, 13)) descriptor = { name: "finalize_abi_external", tag: 13, payloadSize: 6 };
      if (__tnTagEquals(tag, 14)) descriptor = { name: "upgrade_root_official_abi", tag: 14, payloadSize: 278 };
      if (__tnTagEquals(tag, 15)) descriptor = { name: "core_create_meta_permanent", tag: 15, payloadSize: null };
      if (__tnTagEquals(tag, 16)) descriptor = { name: "core_create_meta_ephemeral", tag: 16, payloadSize: 278 };
      if (__tnTagEquals(tag, 17)) descriptor = { name: "core_create_content_permanent", tag: 17, payloadSize: null };
      if (__tnTagEquals(tag, 18)) descriptor = { name: "core_create_content_ephemeral", tag: 18, payloadSize: 278 };
      if (__tnTagEquals(tag, 19)) descriptor = { name: "core_upgrade", tag: 19, payloadSize: 278 };
      if (__tnTagEquals(tag, 20)) descriptor = { name: "core_close", tag: 20, payloadSize: 278 };
      if (__tnTagEquals(tag, 21)) descriptor = { name: "core_finalize", tag: 21, payloadSize: 278 };
    }
    return new AbiManagerInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asCreateMetaOfficialPermanent(): CreateMetaOfficialPermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return CreateMetaOfficialPermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateMetaOfficialEphemeral(): CreateMetaOfficialEphemeralArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return CreateMetaOfficialEphemeralArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateMetaExternalPermanent(): CreateMetaExternalPermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return CreateMetaExternalPermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateMetaExternalEphemeral(): CreateMetaExternalEphemeralArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return CreateMetaExternalEphemeralArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateAbiOfficialPermanent(): CreateAbiOfficialPermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return CreateAbiOfficialPermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateAbiOfficialEphemeral(): CreateAbiOfficialEphemeralArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return CreateAbiOfficialEphemeralArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateAbiExternalPermanent(): CreateAbiExternalPermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return CreateAbiExternalPermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateAbiExternalEphemeral(): CreateAbiExternalEphemeralArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return CreateAbiExternalEphemeralArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUpgradeAbiOfficial(): UpgradeAbiOfficialArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return UpgradeAbiOfficialArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUpgradeAbiExternal(): UpgradeAbiExternalArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 9)) return null;
    return UpgradeAbiExternalArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCloseAbiOfficial(): CloseAbiOfficialArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 10)) return null;
    return CloseAbiOfficialArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCloseAbiExternal(): CloseAbiExternalArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 11)) return null;
    return CloseAbiExternalArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFinalizeAbiOfficial(): FinalizeAbiOfficialArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 12)) return null;
    return FinalizeAbiOfficialArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFinalizeAbiExternal(): FinalizeAbiExternalArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 13)) return null;
    return FinalizeAbiExternalArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUpgradeRootOfficialAbi(): GovernedAbiArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 14)) return null;
    return GovernedAbiArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreCreateMetaPermanent(): GovernedAbiCreatePermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 15)) return null;
    return GovernedAbiCreatePermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreCreateMetaEphemeral(): GovernedAbiArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 16)) return null;
    return GovernedAbiArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreCreateContentPermanent(): GovernedAbiCreatePermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 17)) return null;
    return GovernedAbiCreatePermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreCreateContentEphemeral(): GovernedAbiArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18)) return null;
    return GovernedAbiArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreUpgrade(): GovernedAbiArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 19)) return null;
    return GovernedAbiArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreClose(): GovernedAbiArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 20)) return null;
    return GovernedAbiArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCoreFinalize(): GovernedAbiArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 21)) return null;
    return GovernedAbiArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class AbiManagerInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: AbiManagerInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: AbiManagerInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = AbiManagerInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("AbiManagerInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: AbiManagerInstruction.Params, fieldContext?: Record<string, number | bigint> }): AbiManagerInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("AbiManagerInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = AbiManagerInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("AbiManagerInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new AbiManagerInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): AbiManagerInstruction.Params {
    return this.__tnParams;
  }

  static builder(): AbiManagerInstructionBuilder {
    return new AbiManagerInstructionBuilder();
  }

  static fromBuilder(builder: AbiManagerInstructionBuilder): AbiManagerInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return AbiManagerInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "create_meta_official_permanent",
      tag: 0,
      payloadSize: null,
      payloadType: "AbiManagerInstruction::payload::create_meta_official_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateMetaOfficialPermanentArgs),
    },
    {
      name: "create_meta_official_ephemeral",
      tag: 1,
      payloadSize: 6,
      payloadType: "AbiManagerInstruction::payload::create_meta_official_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateMetaOfficialEphemeralArgs),
    },
    {
      name: "create_meta_external_permanent",
      tag: 2,
      payloadSize: null,
      payloadType: "AbiManagerInstruction::payload::create_meta_external_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateMetaExternalPermanentArgs),
    },
    {
      name: "create_meta_external_ephemeral",
      tag: 3,
      payloadSize: 68,
      payloadType: "AbiManagerInstruction::payload::create_meta_external_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateMetaExternalEphemeralArgs),
    },
    {
      name: "create_abi_official_permanent",
      tag: 4,
      payloadSize: null,
      payloadType: "AbiManagerInstruction::payload::create_abi_official_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateAbiOfficialPermanentArgs),
    },
    {
      name: "create_abi_official_ephemeral",
      tag: 5,
      payloadSize: 50,
      payloadType: "AbiManagerInstruction::payload::create_abi_official_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateAbiOfficialEphemeralArgs),
    },
    {
      name: "create_abi_external_permanent",
      tag: 6,
      payloadSize: null,
      payloadType: "AbiManagerInstruction::payload::create_abi_external_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateAbiExternalPermanentArgs),
    },
    {
      name: "create_abi_external_ephemeral",
      tag: 7,
      payloadSize: 48,
      payloadType: "AbiManagerInstruction::payload::create_abi_external_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateAbiExternalEphemeralArgs),
    },
    {
      name: "upgrade_abi_official",
      tag: 8,
      payloadSize: 50,
      payloadType: "AbiManagerInstruction::payload::upgrade_abi_official",
      createPayloadBuilder: () => __tnMaybeCallBuilder(UpgradeAbiOfficialArgs),
    },
    {
      name: "upgrade_abi_external",
      tag: 9,
      payloadSize: 48,
      payloadType: "AbiManagerInstruction::payload::upgrade_abi_external",
      createPayloadBuilder: () => __tnMaybeCallBuilder(UpgradeAbiExternalArgs),
    },
    {
      name: "close_abi_official",
      tag: 10,
      payloadSize: 8,
      payloadType: "AbiManagerInstruction::payload::close_abi_official",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CloseAbiOfficialArgs),
    },
    {
      name: "close_abi_external",
      tag: 11,
      payloadSize: 6,
      payloadType: "AbiManagerInstruction::payload::close_abi_external",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CloseAbiExternalArgs),
    },
    {
      name: "finalize_abi_official",
      tag: 12,
      payloadSize: 8,
      payloadType: "AbiManagerInstruction::payload::finalize_abi_official",
      createPayloadBuilder: () => __tnMaybeCallBuilder(FinalizeAbiOfficialArgs),
    },
    {
      name: "finalize_abi_external",
      tag: 13,
      payloadSize: 6,
      payloadType: "AbiManagerInstruction::payload::finalize_abi_external",
      createPayloadBuilder: () => __tnMaybeCallBuilder(FinalizeAbiExternalArgs),
    },
    {
      name: "upgrade_root_official_abi",
      tag: 14,
      payloadSize: 278,
      payloadType: "AbiManagerInstruction::payload::upgrade_root_official_abi",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiArgs),
    },
    {
      name: "core_create_meta_permanent",
      tag: 15,
      payloadSize: null,
      payloadType: "AbiManagerInstruction::payload::core_create_meta_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiCreatePermanentArgs),
    },
    {
      name: "core_create_meta_ephemeral",
      tag: 16,
      payloadSize: 278,
      payloadType: "AbiManagerInstruction::payload::core_create_meta_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiArgs),
    },
    {
      name: "core_create_content_permanent",
      tag: 17,
      payloadSize: null,
      payloadType: "AbiManagerInstruction::payload::core_create_content_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiCreatePermanentArgs),
    },
    {
      name: "core_create_content_ephemeral",
      tag: 18,
      payloadSize: 278,
      payloadType: "AbiManagerInstruction::payload::core_create_content_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiArgs),
    },
    {
      name: "core_upgrade",
      tag: 19,
      payloadSize: 278,
      payloadType: "AbiManagerInstruction::payload::core_upgrade",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiArgs),
    },
    {
      name: "core_close",
      tag: 20,
      payloadSize: 278,
      payloadType: "AbiManagerInstruction::payload::core_close",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiArgs),
    },
    {
      name: "core_finalize",
      tag: 21,
      payloadSize: 278,
      payloadType: "AbiManagerInstruction::payload::core_finalize",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GovernedAbiArgs),
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_payload_payload_size: bigint | null = null;
    let __tnFieldValue_discriminant: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_discriminant = view.getUint8(__tnCursorMutable);
    __tnFieldValue_discriminant = __tnRead_discriminant;
    __tnCursorMutable += 1;
    const __tnEnumTagValue_payload = __tnFieldValue_discriminant;
    if (__tnEnumTagValue_payload === null) return null;
    let __tnEnumSize_payload = 0;
    switch (__tnToBigInt(__tnEnumTagValue_payload)) {
      case 0n: break;
      case 1n: break;
      case 2n: break;
      case 3n: break;
      case 4n: break;
      case 5n: break;
      case 6n: break;
      case 7n: break;
      case 8n: break;
      case 9n: break;
      case 10n: break;
      case 11n: break;
      case 12n: break;
      case 13n: break;
      case 14n: break;
      case 15n: break;
      case 16n: break;
      case 17n: break;
      case 18n: break;
      case 19n: break;
      case 20n: break;
      case 21n: break;
      default: return null;
    }
    if (__tnCursorMutable > __tnLength) return null;
    __tnEnumSize_payload = __tnLength - __tnCursorMutable;
    __tnCursorMutable = __tnLength;
    __tnParamSeq_payload_payload_size = __tnToBigInt(__tnEnumSize_payload);
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_payload_payload_size === null) return null;
    params["payload_payload_size"] = __tnParamSeq_payload_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: AbiManagerInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_discriminant = __tnToBigInt(view.getUint8(0));
    const __tnLayout = AbiManagerInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = AbiManagerInstruction.Params.fromValues({
      payload_discriminant: __tnParam_payload_discriminant,
      payload_payload_size: __tnParamSeq_payload_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_discriminant(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_discriminant(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get discriminant(): number {
    return this.get_discriminant();
  }

  set discriminant(value: number) {
    this.set_discriminant(value);
  }

  payloadVariant(): typeof AbiManagerInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_discriminant();
    return AbiManagerInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): AbiManagerInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("AbiManagerInstruction: unknown payload variant");
    const offset = AbiManagerInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("AbiManagerInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return AbiManagerInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AbiManagerInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AbiManagerInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_discriminant: number | bigint, payload_payload_size: number | bigint): bigint {
    const params = AbiManagerInstruction.Params.fromValues({
      payload_discriminant: payload_discriminant,
      payload_payload_size: payload_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: AbiManagerInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.discriminant"] = params.payload_discriminant;
    record["payload.payload_size"] = params.payload_payload_size;
    return record;
  }

  static footprintIrFromParams(params: AbiManagerInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: AbiManagerInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AbiManagerInstruction');
    return __tnBigIntToNumber(irResult, 'AbiManagerInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): number {
    const params = AbiManagerInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: AbiManagerInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: AbiManagerInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: AbiManagerInstruction.Params } {
    if (!buffer || buffer.length === undefined) {
      return { ok: false, code: "tn.invalid_buffer" };
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      params = extracted.params;
    } else {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      const supplied = params as unknown as Record<string, bigint>;
      for (const [key, value] of Object.entries(extracted.params as unknown as Record<string, bigint>)) {
        if (supplied[key] === undefined || __tnToBigInt(supplied[key]) !== __tnToBigInt(value)) return { ok: false, code: "tn.param_mismatch" };
      }
    }
    const __tnParamsRec = this.__tnPackParams(params);
    const irResult = this.__tnValidateInternal(buffer, __tnParamsRec);
    if (!irResult.ok) {
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'AbiManagerInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'AbiManagerInstruction::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 1 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 0n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s4 = c;
if (c + 2 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x7 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s8 = c;
const s9 = c;
if (c + 8 > b.length) return null; const x10 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s11 = c;
const av12 = v; const ao13 = c;
if (c + 32 > b.length) return null; c += 32;
void s11;
void s9;
let t14: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x10, 62n), 3n)) as bigint | null) {
  case 0n: t14 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s15 = c;
const n16 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 31))))))))); if (n16 === null || n16 < 0n) return null;
if (BigInt(c) + n16 * 32n > BigInt(b.length)) return null; c += Number(n16 * 32n);
void s15;
return c; })(b.subarray(c)); break;
  case 1n: t14 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s17 = c;
const s18 = c;
const av19 = v; const ao20 = c;
if (c + 32 > b.length) return null; c += 32;
void s18;
const n21 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 31))))))))); if (n21 === null || n21 < 0n) return null;
if (BigInt(c) + n21 * 32n > BigInt(b.length)) return null; c += Number(n21 * 32n);
void s17;
return c; })(b.subarray(c)); break;
  case 2n: t14 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s22 = c;
const s23 = c;
const av24 = v; const ao25 = c;
if (c + 32 > b.length) return null; c += 32;
void s23;
const s26 = c;
const av27 = v; const ao28 = c;
if (c + 32 > b.length) return null; c += 32;
void s26;
const n29 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 31))))))))); if (n29 === null || n29 < 0n) return null;
if (BigInt(c) + n29 * 32n > BigInt(b.length)) return null; c += Number(n29 * 32n);
void s22;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t14 === null || c + t14 > b.length) return null; c += t14;
void s8;
void s4;
return c; })(b.subarray(c)); break;
  case 1n: t3 = 6; break;
  case 2n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s30 = c;
if (c + 2 > b.length) return null; const x31 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x32 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s33 = c;
const av34 = v; const ao35 = c;
if (c + 32 > b.length) return null; c += 32;
void s33;
if (c + 32 > b.length) return null; c += 32;
const s36 = c;
const s37 = c;
if (c + 8 > b.length) return null; const x38 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s39 = c;
const av40 = v; const ao41 = c;
if (c + 32 > b.length) return null; c += 32;
void s39;
void s37;
let t42: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x38, 62n), 3n)) as bigint | null) {
  case 0n: t42 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s43 = c;
const n44 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 31))))))))); if (n44 === null || n44 < 0n) return null;
if (BigInt(c) + n44 * 32n > BigInt(b.length)) return null; c += Number(n44 * 32n);
void s43;
return c; })(b.subarray(c)); break;
  case 1n: t42 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s45 = c;
const s46 = c;
const av47 = v; const ao48 = c;
if (c + 32 > b.length) return null; c += 32;
void s46;
const n49 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 31))))))))); if (n49 === null || n49 < 0n) return null;
if (BigInt(c) + n49 * 32n > BigInt(b.length)) return null; c += Number(n49 * 32n);
void s45;
return c; })(b.subarray(c)); break;
  case 2n: t42 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s50 = c;
const s51 = c;
const av52 = v; const ao53 = c;
if (c + 32 > b.length) return null; c += 32;
void s51;
const s54 = c;
const av55 = v; const ao56 = c;
if (c + 32 > b.length) return null; c += 32;
void s54;
const n57 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av40.getUint8(ao41 + 31))))))))); if (n57 === null || n57 < 0n) return null;
if (BigInt(c) + n57 * 32n > BigInt(b.length)) return null; c += Number(n57 * 32n);
void s50;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t42 === null || c + t42 > b.length) return null; c += t42;
void s36;
void s30;
return c; })(b.subarray(c)); break;
  case 3n: t3 = 68; break;
  case 4n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s58 = c;
if (c + 2 > b.length) return null; const x59 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x60 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x61 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x62 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x63 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x64 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 32 > b.length) return null; c += 32;
if (c + 2 > b.length) return null; const x65 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s66 = c;
const s67 = c;
if (c + 8 > b.length) return null; const x68 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s69 = c;
const av70 = v; const ao71 = c;
if (c + 32 > b.length) return null; c += 32;
void s69;
void s67;
let t72: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x68, 62n), 3n)) as bigint | null) {
  case 0n: t72 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s73 = c;
const n74 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 31))))))))); if (n74 === null || n74 < 0n) return null;
if (BigInt(c) + n74 * 32n > BigInt(b.length)) return null; c += Number(n74 * 32n);
void s73;
return c; })(b.subarray(c)); break;
  case 1n: t72 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s75 = c;
const s76 = c;
const av77 = v; const ao78 = c;
if (c + 32 > b.length) return null; c += 32;
void s76;
const n79 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 31))))))))); if (n79 === null || n79 < 0n) return null;
if (BigInt(c) + n79 * 32n > BigInt(b.length)) return null; c += Number(n79 * 32n);
void s75;
return c; })(b.subarray(c)); break;
  case 2n: t72 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s80 = c;
const s81 = c;
const av82 = v; const ao83 = c;
if (c + 32 > b.length) return null; c += 32;
void s81;
const s84 = c;
const av85 = v; const ao86 = c;
if (c + 32 > b.length) return null; c += 32;
void s84;
const n87 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av70.getUint8(ao71 + 31))))))))); if (n87 === null || n87 < 0n) return null;
if (BigInt(c) + n87 * 32n > BigInt(b.length)) return null; c += Number(n87 * 32n);
void s80;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t72 === null || c + t72 > b.length) return null; c += t72;
void s66;
void s58;
return c; })(b.subarray(c)); break;
  case 5n: t3 = 50; break;
  case 6n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s88 = c;
if (c + 2 > b.length) return null; const x89 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x90 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x91 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x92 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x93 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 32 > b.length) return null; c += 32;
if (c + 2 > b.length) return null; const x94 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s95 = c;
const s96 = c;
if (c + 8 > b.length) return null; const x97 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s98 = c;
const av99 = v; const ao100 = c;
if (c + 32 > b.length) return null; c += 32;
void s98;
void s96;
let t101: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x97, 62n), 3n)) as bigint | null) {
  case 0n: t101 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s102 = c;
const n103 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 31))))))))); if (n103 === null || n103 < 0n) return null;
if (BigInt(c) + n103 * 32n > BigInt(b.length)) return null; c += Number(n103 * 32n);
void s102;
return c; })(b.subarray(c)); break;
  case 1n: t101 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s104 = c;
const s105 = c;
const av106 = v; const ao107 = c;
if (c + 32 > b.length) return null; c += 32;
void s105;
const n108 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 31))))))))); if (n108 === null || n108 < 0n) return null;
if (BigInt(c) + n108 * 32n > BigInt(b.length)) return null; c += Number(n108 * 32n);
void s104;
return c; })(b.subarray(c)); break;
  case 2n: t101 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s109 = c;
const s110 = c;
const av111 = v; const ao112 = c;
if (c + 32 > b.length) return null; c += 32;
void s110;
const s113 = c;
const av114 = v; const ao115 = c;
if (c + 32 > b.length) return null; c += 32;
void s113;
const n116 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av99.getUint8(ao100 + 31))))))))); if (n116 === null || n116 < 0n) return null;
if (BigInt(c) + n116 * 32n > BigInt(b.length)) return null; c += Number(n116 * 32n);
void s109;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t101 === null || c + t101 > b.length) return null; c += t101;
void s95;
void s88;
return c; })(b.subarray(c)); break;
  case 7n: t3 = 48; break;
  case 8n: t3 = 50; break;
  case 9n: t3 = 48; break;
  case 10n: t3 = 8; break;
  case 11n: t3 = 6; break;
  case 12n: t3 = 8; break;
  case 13n: t3 = 6; break;
  case 14n: t3 = 278; break;
  case 15n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s117 = c;
const s118 = c;
const s119 = c;
if (c + 2 > b.length) return null; const x120 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s121 = c;
const av122 = v; const ao123 = c;
if (c + 32 > b.length) return null; c += 32;
void s121;
void s119;
const s124 = c;
if (c + 2 > b.length) return null; const x125 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s126 = c;
const av127 = v; const ao128 = c;
if (c + 32 > b.length) return null; c += 32;
void s126;
void s124;
const s129 = c;
if (c + 2 > b.length) return null; const x130 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s131 = c;
const av132 = v; const ao133 = c;
if (c + 32 > b.length) return null; c += 32;
void s131;
void s129;
const s134 = c;
if (c + 2 > b.length) return null; const x135 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s136 = c;
const av137 = v; const ao138 = c;
if (c + 32 > b.length) return null; c += 32;
void s136;
void s134;
const s139 = c;
if (c + 2 > b.length) return null; const x140 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s141 = c;
const av142 = v; const ao143 = c;
if (c + 32 > b.length) return null; c += 32;
void s141;
void s139;
const s144 = c;
if (c + 2 > b.length) return null; const x145 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s146 = c;
const av147 = v; const ao148 = c;
if (c + 32 > b.length) return null; c += 32;
void s146;
void s144;
const s149 = c;
if (c + 2 > b.length) return null; const x150 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s151 = c;
const av152 = v; const ao153 = c;
if (c + 32 > b.length) return null; c += 32;
void s151;
void s149;
if (c + 4 > b.length) return null; const x154 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x155 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 32 > b.length) return null; c += 32;
void s118;
const s156 = c;
const s157 = c;
if (c + 8 > b.length) return null; const x158 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s159 = c;
const av160 = v; const ao161 = c;
if (c + 32 > b.length) return null; c += 32;
void s159;
void s157;
let t162: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x158, 62n), 3n)) as bigint | null) {
  case 0n: t162 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s163 = c;
const n164 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 31))))))))); if (n164 === null || n164 < 0n) return null;
if (BigInt(c) + n164 * 32n > BigInt(b.length)) return null; c += Number(n164 * 32n);
void s163;
return c; })(b.subarray(c)); break;
  case 1n: t162 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s165 = c;
const s166 = c;
const av167 = v; const ao168 = c;
if (c + 32 > b.length) return null; c += 32;
void s166;
const n169 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 31))))))))); if (n169 === null || n169 < 0n) return null;
if (BigInt(c) + n169 * 32n > BigInt(b.length)) return null; c += Number(n169 * 32n);
void s165;
return c; })(b.subarray(c)); break;
  case 2n: t162 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s170 = c;
const s171 = c;
const av172 = v; const ao173 = c;
if (c + 32 > b.length) return null; c += 32;
void s171;
const s174 = c;
const av175 = v; const ao176 = c;
if (c + 32 > b.length) return null; c += 32;
void s174;
const n177 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av160.getUint8(ao161 + 31))))))))); if (n177 === null || n177 < 0n) return null;
if (BigInt(c) + n177 * 32n > BigInt(b.length)) return null; c += Number(n177 * 32n);
void s170;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t162 === null || c + t162 > b.length) return null; c += t162;
void s156;
void s117;
return c; })(b.subarray(c)); break;
  case 16n: t3 = 278; break;
  case 17n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s178 = c;
const s179 = c;
const s180 = c;
if (c + 2 > b.length) return null; const x181 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s182 = c;
const av183 = v; const ao184 = c;
if (c + 32 > b.length) return null; c += 32;
void s182;
void s180;
const s185 = c;
if (c + 2 > b.length) return null; const x186 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s187 = c;
const av188 = v; const ao189 = c;
if (c + 32 > b.length) return null; c += 32;
void s187;
void s185;
const s190 = c;
if (c + 2 > b.length) return null; const x191 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s192 = c;
const av193 = v; const ao194 = c;
if (c + 32 > b.length) return null; c += 32;
void s192;
void s190;
const s195 = c;
if (c + 2 > b.length) return null; const x196 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s197 = c;
const av198 = v; const ao199 = c;
if (c + 32 > b.length) return null; c += 32;
void s197;
void s195;
const s200 = c;
if (c + 2 > b.length) return null; const x201 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s202 = c;
const av203 = v; const ao204 = c;
if (c + 32 > b.length) return null; c += 32;
void s202;
void s200;
const s205 = c;
if (c + 2 > b.length) return null; const x206 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s207 = c;
const av208 = v; const ao209 = c;
if (c + 32 > b.length) return null; c += 32;
void s207;
void s205;
const s210 = c;
if (c + 2 > b.length) return null; const x211 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s212 = c;
const av213 = v; const ao214 = c;
if (c + 32 > b.length) return null; c += 32;
void s212;
void s210;
if (c + 4 > b.length) return null; const x215 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x216 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 32 > b.length) return null; c += 32;
void s179;
const s217 = c;
const s218 = c;
if (c + 8 > b.length) return null; const x219 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s220 = c;
const av221 = v; const ao222 = c;
if (c + 32 > b.length) return null; c += 32;
void s220;
void s218;
let t223: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x219, 62n), 3n)) as bigint | null) {
  case 0n: t223 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s224 = c;
const n225 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 31))))))))); if (n225 === null || n225 < 0n) return null;
if (BigInt(c) + n225 * 32n > BigInt(b.length)) return null; c += Number(n225 * 32n);
void s224;
return c; })(b.subarray(c)); break;
  case 1n: t223 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s226 = c;
const s227 = c;
const av228 = v; const ao229 = c;
if (c + 32 > b.length) return null; c += 32;
void s227;
const n230 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 31))))))))); if (n230 === null || n230 < 0n) return null;
if (BigInt(c) + n230 * 32n > BigInt(b.length)) return null; c += Number(n230 * 32n);
void s226;
return c; })(b.subarray(c)); break;
  case 2n: t223 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s231 = c;
const s232 = c;
const av233 = v; const ao234 = c;
if (c + 32 > b.length) return null; c += 32;
void s232;
const s235 = c;
const av236 = v; const ao237 = c;
if (c + 32 > b.length) return null; c += 32;
void s235;
const n238 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av221.getUint8(ao222 + 31))))))))); if (n238 === null || n238 < 0n) return null;
if (BigInt(c) + n238 * 32n > BigInt(b.length)) return null; c += Number(n238 * 32n);
void s231;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t223 === null || c + t223 > b.length) return null; c += t223;
void s217;
void s178;
return c; })(b.subarray(c)); break;
  case 18n: t3 = 278; break;
  case 19n: t3 = 278; break;
  case 20n: t3 = 278; break;
  case 21n: t3 = 278; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: AbiManagerInstruction.Params }): AbiManagerInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const derived = this.__tnExtractParams(view, buffer);
      if (!derived) return null;
      params = derived.params;
    }
    const validation = this.validate(buffer, { params });
    if (!validation.ok) {
      return null;
    }
    const cached = validation.params ?? params;
    const state = new AbiManagerInstruction(buffer, cached);
    return state;
  }


}

export namespace AbiManagerInstruction {
  export type Params = {
    /** ABI path: payload.discriminant */
    readonly payload_discriminant: bigint;
    /** ABI path: payload.payload_size */
    readonly payload_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    payload_discriminant: "payload.discriminant",
    payload_payload_size: "payload.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): Params {
      return {
        payload_discriminant: __tnToBigInt(input.payload_discriminant),
        payload_payload_size: __tnToBigInt(input.payload_payload_size),
      };
    },
    fromBuilder(source: { dynamicParams(): Params } | { params: Params } | Params): Params {
      if ((source as { dynamicParams?: () => Params }).dynamicParams) {
        return (source as { dynamicParams(): Params }).dynamicParams();
      }
      if ((source as { params?: Params }).params) {
        return (source as { params: Params }).params;
      }
      return source as Params;
    }
  };

  export function params(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class AbiManagerInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_discriminant: number | null = null;
  private __tnPayload_payload: { descriptor: typeof AbiManagerInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: AbiManagerInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: AbiManagerInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<AbiManagerInstructionBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(1);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_discriminant(value: number): void {
    this.__tnField_discriminant = value;
    this.__tnInvalidate();
  }

  set_discriminant(value: number): this {
    this.__tnAssign_discriminant(value);
    return this;
  }

  payload(): __TnVariantSelectorResult<AbiManagerInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, AbiManagerInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_discriminant(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("AbiManagerInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("AbiManagerInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = AbiManagerInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("AbiManagerInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("AbiManagerInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = AbiManagerInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("AbiManagerInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): AbiManagerInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = AbiManagerInstruction.from_array(buffer, { params });
    if (!view) throw new Error("AbiManagerInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): AbiManagerInstruction {
    return this.finish();
  }

  dynamicParams(): AbiManagerInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): AbiManagerInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = AbiManagerInstruction.Params.fromValues({
      payload_discriminant: (() => { if (this.__tnField_discriminant === null) throw new Error("AbiManagerInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_discriminant); })(),
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("AbiManagerInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_discriminant === null) throw new Error("AbiManagerInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("AbiManagerInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_discriminant);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: AbiManagerInstruction.Params): void {
    const result = AbiManagerInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ AbiManagerInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("AbiManagerInstruction", (params) => AbiManagerInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("AbiManagerInstruction", (buffer, params) => AbiManagerInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AbiManagerInstruction", (buffer) => { const result = AbiManagerInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
