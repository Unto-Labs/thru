// Generated from the canonical program registry; do not edit.
/** Canonical programs: seed (null for the fixed Core root), managing program
 * (`root`: the fixed Core executable; `core`: Core-managed; `public`: an
 * application deployed under the Public program manager) and whether it has
 * an official ABI. */
export const CANONICAL_PROGRAMS = [
  { name: 'core_manager', seed: null, manager: 'root', abi: true },
  { name: 'core_peer_manager', seed: 'thru-core-peer:v1', manager: 'core', abi: true },
  { name: 'public_manager', seed: 'thru-main-manager:949457', manager: 'core', abi: true },
  { name: 'feature_gate', seed: 'feature_gate_program', manager: 'core', abi: false },
  { name: 'noop', seed: 'thru-program:20843460', manager: 'core', abi: true },
  { name: 'multicall', seed: 'thru-program:75603645', manager: 'core', abi: true },
  { name: 'abi_manager', seed: 'thru-program:17187266', manager: 'core', abi: true },
  { name: 'token', seed: 'thru-program:1023374292', manager: 'core', abi: true },
  { name: 'wthru', seed: 'thru-program:170806538', manager: 'core', abi: true },
  { name: 'block_producer', seed: 'thru-program:1698028031', manager: 'core', abi: true },
  { name: 'consensus_validator', seed: 'thru-program:12467360', manager: 'core', abi: true },
  { name: 'eoa', seed: 'thru-program:142650', manager: 'core', abi: true },
  { name: 'uploader', seed: 'thru-program:191563656778', manager: 'core', abi: true },
  { name: 'compression', seed: 'thru-program:79012', manager: 'core', abi: true },
  { name: 'multisig', seed: 'thru-program:43791523', manager: 'core', abi: true },
  { name: 'native_token_vault', seed: 'thru-program:2904762572', manager: 'core', abi: true },
  { name: 'faucet', seed: 'thru-program:310129', manager: 'public', abi: true },
  { name: 'name_service', seed: 'thru-program:2236909', manager: 'public', abi: true },
  { name: 'oracle', seed: 'thru-program:87959905', manager: 'public', abi: true },
  { name: 'amm', seed: 'thru-program:4614050', manager: 'public', abi: true },
  { name: 'clob', seed: 'thru-program:79287062', manager: 'public', abi: true },
  { name: 'thru_registrar', seed: 'thru-program:449594', manager: 'public', abi: true },
  { name: 'wallet', seed: 'thru-program:1746189', manager: 'public', abi: true },
  { name: 'nft', seed: 'thru-program:1654635', manager: 'public', abi: true },
  { name: 'perps', seed: 'thru-program:6641239756', manager: 'public', abi: true },
] as const;
export type CanonicalProgramName = typeof CANONICAL_PROGRAMS[number]['name'];
export const CORE_MANAGER_HEX = '0000000000000000000000000000000000000000000000000000000000000001';
export const CORE_CONFIG_SEED = 'thru-core-config:v1';
export const FEATURE_GATE_GLOBAL_SEED = 'global_feature_gate_account';
