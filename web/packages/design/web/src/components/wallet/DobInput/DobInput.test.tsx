// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DobInput, type DobInputProps } from "./DobInput";
import { dobToIso } from "./dob";

let container: HTMLDivElement;
let root: Root;
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

const render = (props: Partial<DobInputProps> = {}) =>
  act(async () =>
    root.render(
      <DobInput
        label="Date of birth"
        value=""
        onValueChange={() => {}}
        {...props}
      />,
    ),
  );

function Controlled({
  onValueChange,
}: {
  onValueChange: (value: string) => void;
}) {
  const [value, setValue] = React.useState("");
  return (
    <DobInput
      label="Date of birth"
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

const control = (name: string) => {
  const found = container.querySelector<HTMLInputElement>(
    `[aria-label="${name}"]`,
  );
  if (!found) throw new Error(`Missing ${name}`);
  return found;
};
const controls = () =>
  Array.from(
    container.querySelectorAll<HTMLElement>(
      '[role="combobox"], input:not([aria-hidden="true"])',
    ),
  );
const months = [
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
];
const monthOptions = () =>
  Array.from(document.body.querySelectorAll<HTMLElement>('[role="option"]'));

async function choose(month: string) {
  await act(async () => control("Month").click());
  const option = monthOptions().find(
    (node) => node.getAttribute("aria-label") === month,
  );
  if (!option) throw new Error(`Missing month ${month}`);
  await act(async () => option.click());
}

async function type(name: string, text: string) {
  await act(async () => {
    const input = control(name);
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )?.set?.call(input, text);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

it("groups a month picker, a day field and a year field under the label", async () => {
  await render();
  const fieldset = container.querySelector("fieldset");
  const legendId = fieldset?.getAttribute("aria-labelledby");
  expect(legendId && document.getElementById(legendId)?.textContent).toBe(
    "Date of birth",
  );
  expect(controls().map((node) => node.getAttribute("aria-label"))).toEqual([
    "Month",
    "Day",
    "Year",
  ]);
  expect(container.querySelector("label")).toBeNull();

  const month = control("Month");
  expect(month.getAttribute("role")).toBe("combobox");
  expect(month.textContent).toBe("Month");
  await act(async () => month.click());
  expect(monthOptions().map((option) => option.textContent)).toEqual(months);

  for (const [name, maxLength] of [
    ["Day", "2"],
    ["Year", "4"],
  ]) {
    const input = control(name);
    expect(input.getAttribute("placeholder")).toBe(name);
    expect(input.getAttribute("maxlength")).toBe(maxLength);
    expect(input.getAttribute("inputmode")).toBe("numeric");
    expect(input.getAttribute("type")).toBe("text");
    expect(input.getAttribute("autocomplete")).toBe("off");
    expect(input.getAttribute("autocorrect")).toBe("off");
    expect(input.getAttribute("autocapitalize")).toBe("off");
    expect(input.getAttribute("spellcheck")).toBe("false");
    expect(input.getAttribute("data-1p-ignore")).toBe("true");
    expect(input.getAttribute("data-lpignore")).toBe("true");
    expect(input.getAttribute("data-form-type")).toBe("other");
  }
  expect(container.querySelector("[name]")).toBeNull();
});

it("shows a stored month-first value as a month name, day and year", async () => {
  await render({ value: "01/02/1990" });
  expect(control("Month").textContent).toBe("January");
  expect(control("Day").value).toBe("02");
  expect(control("Year").value).toBe("1990");
});

it("reports partial values while the user fills the parts in any order, keeping only digits", async () => {
  const onValueChange = vi.fn();
  await act(async () =>
    root.render(<Controlled onValueChange={onValueChange} />),
  );
  await choose("July");
  expect(onValueChange).toHaveBeenLastCalledWith("7//");
  // Filling a part never moves focus on to the next one.
  const focused = document.activeElement;
  await type("Day", "0x4");
  expect(onValueChange).toHaveBeenLastCalledWith("7/04/");
  expect(document.activeElement).toBe(focused);
  await type("Year", "19a90");
  expect(onValueChange).toHaveBeenLastCalledWith("7/04/1990");
  expect(dobToIso(onValueChange.mock.lastCall?.[0])).toBe("1990-07-04");
  expect(document.activeElement).toBe(focused);

  await act(async () =>
    root.render(
      <DobInput label="Date of birth" value="" onValueChange={onValueChange} />,
    ),
  );
  await type("Year", "1990");
  expect(onValueChange).toHaveBeenLastCalledWith("//1990");
  await act(async () =>
    root.render(
      <DobInput
        label="Date of birth"
        value="/4/"
        onValueChange={onValueChange}
      />,
    ),
  );
  await type("Day", "");
  expect(onValueChange).toHaveBeenLastCalledWith("");
});

it("shows one error for the group and marks every part invalid", async () => {
  await render({ value: "2/30/1990", error: "Enter a real date" });
  const errors = Array.from(container.querySelectorAll("p")).filter(
    (node) => node.textContent === "Enter a real date",
  );
  expect(errors).toHaveLength(1);
  for (const node of controls()) {
    expect(node.getAttribute("aria-invalid")).toBe("true");
    expect(
      document.getElementById(node.getAttribute("aria-describedby") ?? ""),
    ).toBe(errors[0]);
  }
  await render({ value: "2/3/1990" });
  for (const node of controls()) {
    expect(node.getAttribute("aria-invalid")).not.toBe("true");
    expect(node.hasAttribute("aria-describedby")).toBe(false);
  }
});

it("disables every part", async () => {
  await render({ disabled: true });
  expect(controls()).toHaveLength(3);
  for (const node of controls())
    expect((node as HTMLInputElement).disabled).toBe(true);
});
