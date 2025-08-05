import React from "react";
import { UseFormRegister } from "react-hook-form";

interface InputFieldProps {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  register: UseFormRegister<any>
}

const InputField: React.FC<InputFieldProps> = ({name,label,type,placeholder,register}) => {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-gray-800 text-sm font-bold mb-1 blcok  "
      >
      {label}
      </label>
      <input
        type={type}
        id={name}
        placeholder={placeholder}
        className="border rounded w-full shadow py-3 px-4 text-gray-700 leading-tight focus:outline-none "
        {...register(name,{required: "この項目は必須です。"})}
      />
    </div>
  );
};

export default InputField;
