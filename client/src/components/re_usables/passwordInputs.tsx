import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Label } from "../ui/Label";
import { Input } from "../ui/Input";
import type { PasswordInputProps } from "./interfaces";


export const PasswordInput = <T,>({ label, id, name, formik }:PasswordInputProps<T>) => {
  const [show, setShow] = useState(false);

  return (
    <div className="">
      <Label
        htmlFor={id}
        className="block text-black font-semibold"
      >
        {label}
      </Label>
      <div className="relative">
        <Input
          type={show ? "text" : "password"}
          id={id}
          name={name as string}
          value={formik.values[name] as string}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="w-full px-4 py-2 mt-2 border border-gray-300  text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-700 transition"
          placeholder={`Enter your ${label.toLowerCase()}`}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {formik.touched[name] && formik.errors[name] && (
        <p className="text-red-500 text-sm mt-1">
          {formik.errors[name] as string}
        </p>
      )}
    </div>
  );
};
