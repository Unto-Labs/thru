import * as React from "react";
import { Fieldset } from "../../Fieldset/Fieldset";
import { Input } from "../../Input/Input";
import { cn } from "../../../utils";
import { Picker } from "../Picker/Picker";
import "./DobInput.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
].map((name, index) => ({ code: String(index + 1), name }));

const noAutofill = {
  autoComplete: "off",
  autoCorrect: "off",
  autoCapitalize: "off",
  spellCheck: false,
  "data-1p-ignore": true,
  "data-lpignore": "true",
  "data-form-type": "other",
} as const;

export interface DobInputProps {
  /** Month, day and year joined by "/", any part empty while unfilled; "" when all are empty. */
  value: string;
  onValueChange: (text: string) => void;
  label: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function DobInput({
  value,
  onValueChange,
  label,
  error,
  disabled,
  className,
}: DobInputProps) {
  const errorId = React.useId();
  const [month = "", day = "", year = ""] = value.split("/");
  const set = (index: number, part: string) => {
    const parts = [month, day, year];
    parts[index] = part;
    onValueChange(parts.some(Boolean) ? parts.join("/") : "");
  };
  const invalid = !!error;
  const describedBy = invalid ? errorId : undefined;
  const digits =
    (index: number, max: number) =>
    (event: React.ChangeEvent<HTMLInputElement>) =>
      set(index, event.currentTarget.value.replace(/\D/g, "").slice(0, max));

  return (
    <Fieldset.Root className={cn("tds-dob", className)} disabled={disabled}>
      <Fieldset.Legend>{label}</Fieldset.Legend>
      <div className="tds-dob__row">
        <Picker
          className="tds-dob__month"
          label="Month"
          hideLabel
          placeholder="Month"
          noun="months"
          options={MONTHS}
          value={/^\d+$/.test(month) ? String(Number(month)) : null}
          onValueChange={(code) => set(0, code)}
          invalid={invalid}
          aria-describedby={describedBy}
          disabled={disabled}
        />
        <Input
          {...noAutofill}
          size="lg"
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="Day"
          aria-label="Day"
          className="tds-dob__digits"
          value={day}
          onChange={digits(1, 2)}
          error={invalid}
          aria-describedby={describedBy}
        />
        <Input
          {...noAutofill}
          size="lg"
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="Year"
          aria-label="Year"
          className="tds-dob__digits"
          value={year}
          onChange={digits(2, 4)}
          error={invalid}
          aria-describedby={describedBy}
        />
      </div>
      {error && (
        <p id={errorId} className="tds-field__error">
          {error}
        </p>
      )}
    </Fieldset.Root>
  );
}
