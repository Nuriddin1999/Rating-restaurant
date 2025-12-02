import "./SearchField.css";

type SearchFieldProps = {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  placeholder?: string;
};

export const SearchField = ({
  value,
  onChange,
  disabled,
  placeholder,
}: SearchFieldProps) => {
  return (
    <input
      className="search-field"
      type="text"
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
    />
  );
};
