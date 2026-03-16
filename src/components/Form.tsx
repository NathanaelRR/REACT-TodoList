import { ChangeEvent, FormEvent } from "react";

type FormProps = {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  value: string;
  placeholderText: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  buttonText: string;
};

export default function Form({
  onSubmit,
  value,
  placeholderText,
  onChange,
  buttonText
}: FormProps) {
  return (
    <>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          value={value}
          placeholder={placeholderText}
          onChange={onChange}
        />
        <button>{buttonText}</button>
      </form>
    </>
  );
}