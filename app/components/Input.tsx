import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FormInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
}

const FormInput = ({
  label,
  type = "text",
  placeholder,
  registration,
  error,
}: FormInputProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-semibold">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...registration}
        className={`border p-2 rounded text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-200 ${
          error ? "border-red-500" : "border-gray-200"
        }`}
      />
      {error && <p className="text-red-500 text-sm">{error.message}</p>}
    </div>
  );
};

export default FormInput;
