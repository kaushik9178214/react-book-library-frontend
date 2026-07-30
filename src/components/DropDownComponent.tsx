export default function DropdownComponent<
  T extends { name: string; id: number },
>({
  name,
  value,
  options,
  handleChange,
}: {
  name: string;
  value: number;
  options: T[];
  handleChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div>
      {/* <label className="" htmlFor={name}>
        {name}:
      </label> */}
      <select
        className="form-select form-select-md"
        name={name}
        id={name}
        value={value}
        onChange={handleChange}
      >
        <option disabled value={0}>
          Select {name}
        </option>
        {options.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
}
