interface FieldErrorProps {
  message: string;
}

export default function FieldError({ message }: FieldErrorProps) {
  return <p role="alert">{message}</p>;
}
