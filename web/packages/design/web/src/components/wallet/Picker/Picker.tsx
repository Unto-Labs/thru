import * as React from "react";
import { Field } from "@base-ui/react/field";
import { Combobox } from "../../Combobox/Combobox";
import { cn } from "../../../utils";
import { matchesOption, pickerOptionLabel, type PickerOption } from "./options";
import "../../Field/Field.css";
import "./Picker.css";

export interface PickerProps<Code extends string> {
  options: readonly PickerOption<Code>[];
  value: Code | null;
  onValueChange: (code: Code) => void;
  label: string;
  /** Plural name of the options for the search box and the empty list, e.g. "countries". */
  noun: string;
  matches?: (option: PickerOption<Code>, query: string) => boolean;
  /** Text on the trigger for the chosen option; its name by default. */
  display?: (option: PickerOption<Code>) => string;
  /** List each option's code beside its name. */
  showCodes?: boolean;
  placeholder?: string;
  /** Name the field for assistive tech only: it sits in a row under a shared legend. */
  hideLabel?: boolean;
  error?: string;
  /** Error styling whose message the caller shows, under the row it shares. */
  invalid?: boolean;
  "aria-describedby"?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

/** The wallet's one dropdown field: a searchable list under a 48px trigger. */
export function Picker<Code extends string>({
  options,
  value,
  onValueChange,
  label,
  noun,
  matches = matchesOption,
  display = (option) => option.name,
  showCodes = false,
  placeholder,
  hideLabel = false,
  error,
  invalid = !!error,
  "aria-describedby": describedBy,
  disabled,
  id,
  className,
}: PickerProps<Code>) {
  const searchLabel = `Search ${noun}`;
  const selected = options.find((option) => option.code === value) ?? null;
  const errorId = React.useId();
  const labelId = React.useId();
  // Portal into the caller's skin scope so the popup keeps its theme and custom properties.
  const [portalContainer, setPortalContainer] =
    React.useState<HTMLElement | null>(null);
  const [collisionBoundary, setCollisionBoundary] =
    React.useState<Element | null>(null);
  const triggerRef = React.useCallback((node: HTMLButtonElement | null) => {
    setPortalContainer(
      node?.closest<HTMLElement>("body [data-tds-skin]") ?? null,
    );
    setCollisionBoundary(node?.closest(".tds-frame") ?? null);
  }, []);

  return (
    <Field.Root
      disabled={disabled}
      className={cn("tds-field tds-picker", className)}
    >
      {!hideLabel && (
        <Field.Label
          id={labelId}
          nativeLabel={false}
          render={<div />}
          className="tds-field__label"
        >
          {label}
        </Field.Label>
      )}
      <Combobox.Root
        id={id}
        items={options}
        value={selected}
        onValueChange={(option) => {
          if (option && option.blockedReason === undefined)
            onValueChange(option.code);
        }}
        itemToStringLabel={display}
        filter={matches}
        disabled={disabled}
      >
        <Combobox.Trigger
          ref={triggerRef}
          id={id}
          aria-labelledby={hideLabel ? undefined : labelId}
          aria-label={hideLabel ? label : undefined}
          className="tds-picker__trigger"
          data-error={invalid || undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={error ? errorId : describedBy}
          onKeyDown={(event) => {
            // Closed-trigger typeahead commits partial matches; search belongs in the popup.
            if (event.key.length === 1 && event.key !== " ")
              event.preventBaseUIHandler();
          }}
        >
          <span
            className="tds-picker__value"
            data-placeholder={selected ? undefined : ""}
          >
            {selected ? display(selected) : placeholder}
          </span>
          <Combobox.Icon className="tds-picker__icon">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Combobox.Icon>
        </Combobox.Trigger>
        <Combobox.Portal container={portalContainer ?? undefined}>
          <Combobox.Positioner
            className="tds-picker__positioner"
            sideOffset={4}
            align="start"
            collisionBoundary={collisionBoundary ?? undefined}
            collisionPadding={16}
            collisionAvoidance={{ align: "shift", fallbackAxisSide: "none" }}
          >
            <Combobox.Popup className="tds-picker__popup" aria-label={label}>
              <div className="tds-picker__search-wrap">
                <Combobox.Input
                  className="tds-picker__search"
                  aria-label={searchLabel}
                  placeholder={searchLabel}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  data-1p-ignore
                  data-lpignore="true"
                  data-form-type="other"
                />
              </div>
              <Combobox.Empty className="tds-picker__empty">
                No matching {noun}
              </Combobox.Empty>
              <Combobox.List className="tds-picker__list">
                {(option: PickerOption<Code>) => (
                  <Combobox.Item
                    key={option.code}
                    value={option}
                    disabled={option.blockedReason !== undefined}
                    aria-label={pickerOptionLabel(option)}
                    className="tds-picker__option"
                  >
                    <Combobox.ItemIndicator>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="m3 8 3 3 7-7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Combobox.ItemIndicator>
                    {showCodes && (
                      <span className="tds-picker__code" aria-hidden>
                        {option.code}
                      </span>
                    )}
                    <span className="tds-picker__text">
                      <span>{option.name}</span>
                      {option.blockedReason !== undefined && (
                        <span className="tds-picker__reason">
                          {option.blockedReason}
                        </span>
                      )}
                    </span>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      {error && (
        <Field.Error match id={errorId} className="tds-field__error">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
}
