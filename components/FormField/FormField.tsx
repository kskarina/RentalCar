"use client";

import { useId } from "react";
import { useField } from "formik";
import clsx from "clsx";
import { FiAlertCircle } from "react-icons/fi";
import css from "./FormField.module.css";

interface FormFieldProps {
  name: string;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  isMultiline?: boolean;
  isRequired?: boolean;
}

const FormField = ({
  name,
  label,
  type = "text",
  autoComplete,
  isMultiline = false,
  isRequired = false,
}: FormFieldProps) => {
  const id = useId();
  const errorId = `${id}-error`;
  const [field, meta] = useField(name);

  const error = meta.touched ? meta.error : undefined;
  const placeholder = isRequired ? `${label}*` : label;

  const controlProps = {
    ...field,
    id,
    className: clsx(
      css.control,
      isMultiline && css.multiline,
      error && css.invalid,
    ),
    placeholder,
    required: isRequired,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className={css.field}>
      <div className={css.wrapper}>
        <label className="visually-hidden" htmlFor={id}>
          {label}
        </label>
        {isMultiline ? (
          <textarea {...controlProps} />
        ) : (
          <input {...controlProps} type={type} autoComplete={autoComplete} />
        )}
        {error && field.value && (
          <span className={css.chip} aria-hidden="true">
            {placeholder}
          </span>
        )}
        {error && <FiAlertCircle className={css.icon} aria-hidden="true" />}
      </div>
      {error && (
        <p id={errorId} className={css.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
