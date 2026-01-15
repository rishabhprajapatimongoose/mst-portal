import React from "react";

const FormInput = ({
  label,
  placeholder,
  type = "text",
  name,
  register,
  registerOptions,
  error,
  value,
  onChange,
  ...props
}) => {
  const hasError = Boolean(error);

  // Check if using react-hook-form
  const isUsingReactHookForm = register && name;

  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label className="mb-2 block text-base xl:text-lg text-[#CDCDCD]">
          {label}
        </label>
      )}

      {/* Input */}
      <input
        type={type}
        placeholder={placeholder}
        {...(isUsingReactHookForm
          ? register(name, registerOptions)
          : { value, onChange })}
        className={`
          w-full
          rounded-[17px]
          px-3 py-4
          text-white
          placeholder:text-indigo-300/40
          outline-none
          transition
          ${
            hasError
              ? "border border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
              : "border border-[#4C58C6] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
          }
        `}
        {...props}
      />

      {/* Validation message */}
      {hasError && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default FormInput;
