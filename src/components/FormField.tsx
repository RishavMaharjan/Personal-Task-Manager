import FieldError from "./FieldError";

interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  min?: string;
  error: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}

export default function FormField({
  id,
  label,
  type = "text",
  value,
  min,
  error,
  onChange,
  onBlur,
}: FormFieldProps) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
      />
      {error && <FieldError message={error} />}
    </>
  );
}
