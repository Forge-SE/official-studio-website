"use client";

import type { FormikProps, FormikValues } from "formik";
import { useId } from "react";
import { Arrow } from "../loupe/Icons";

type FieldProps<Values extends FormikValues> = {
  formik: FormikProps<Values>;
  name: Extract<keyof Values, string>;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  hint?: string;
  wide?: boolean;
  required?: boolean;
  /** Renders a multi-line box with this many rows. */
  rows?: number;
  placeholder?: string;
  /** Renders a menu with these options. */
  options?: string[];
};

export function Field<Values extends FormikValues>({
  formik,
  name,
  label,
  type = "text",
  autoComplete,
  hint,
  wide,
  required,
  rows,
  placeholder,
  options,
}: FieldProps<Values>) {
  const id = useId();
  const { error, touched } = formik.getFieldMeta(name);
  const showError = Boolean(touched && error);
  const describedBy =
    [hint && `${id}-hint`, showError && `${id}-error`]
      .filter(Boolean)
      .join(" ") || undefined;

  const control = {
    ...formik.getFieldProps(name),
    id,
    "aria-invalid": showError || undefined,
    "aria-required": required || undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div className={wide || rows ? "field wide" : "field"}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...control}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...control} rows={rows} placeholder={placeholder} />
      ) : (
        <input {...control} type={type} autoComplete={autoComplete} />
      )}
      {hint ? <small id={`${id}-hint`}>{hint}</small> : null}
      {showError ? (
        <small id={`${id}-error`} className="field-error">
          {error}
        </small>
      ) : null}
    </div>
  );
}

type ChipsProps<Values extends FormikValues> = {
  formik: FormikProps<Values>;
  name: Extract<keyof Values, string>;
  legend: string;
  options: string[];
};

export function Chips<Values extends FormikValues>({
  formik,
  name,
  legend,
  options,
}: ChipsProps<Values>) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={formik.values[name] === option}
              onChange={formik.handleChange}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type SubmitRowProps = {
  label: string;
  sending: boolean;
  status: string;
  tone?: "white" | "blue";
};

export function SubmitRow({
  label,
  sending,
  status,
  tone = "white",
}: SubmitRowProps) {
  return (
    <>
      <button
        type="submit"
        className={`button ${tone === "blue" ? "tone-blue" : "button-white"}`}
        disabled={sending}
      >
        {sending ? "Sending…" : label}
        <Arrow />
      </button>
      <p role="status">{status}</p>
    </>
  );
}
