export interface PickerOption<Code extends string = string> {
  code: Code;
  name: string;
  blockedReason?: string;
}

export function matchesOption(
  option: PickerOption,
  query: string,
  normalize: (text: string) => string = (text) => text.toLowerCase(),
  aliases?: readonly string[],
): boolean {
  const normalized = normalize(query.trim());
  return (
    option.code.toLowerCase().startsWith(normalized) ||
    ` ${normalize(option.name)}`.includes(` ${normalized}`) ||
    aliases?.some((alias) => alias.startsWith(normalized)) === true
  );
}

export function pickerOptionLabel(option: PickerOption): string {
  return option.blockedReason === undefined
    ? option.name
    : `${option.name}. ${option.blockedReason}`;
}
