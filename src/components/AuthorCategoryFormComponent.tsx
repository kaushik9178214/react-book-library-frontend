import InputComponent from "./InputComponent";

export default function AuthorCategryFormComponent({
  name,
  value,
  error,
  inputChange,
}: {
  name: string;
  value: string;
  error: string;
  inputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <InputComponent
        name={name}
        value={value}
        label="Name"
        onChange={inputChange}
      />
      <div className="text-danger">{error}</div>
    </div>
  );
}
