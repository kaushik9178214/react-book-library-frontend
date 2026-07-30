import { MDBInput } from "mdb-react-ui-kit";
import type { HTMLInputTypeAttribute } from "react";

export default function InputComponent({
  type = "text",
  name,
  className,
  label,
  value,
  onChange,
  error,
}: {
  type?: HTMLInputTypeAttribute;
  className?: string;
  label?: string;
  name?: string;
  value?: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <>
      <MDBInput
        name={name}
        value={value}
        onChange={onChange}
        label={label}
        className={`${className}`}
        type={type}
      />
      <div className="text-danger">{error}</div>
    </>
  );
}
