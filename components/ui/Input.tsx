"use client";

import { ChangeEvent } from "react";

type InputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
};

export default function Input({
  value,
  onChange,
  placeholder = "",
  type = "text",
  disabled = false,
}: InputProps) {
  return (
    <input
      type={type}
      value={value}
      disabled={disabled}
      placeholder={placeholder}
      onChange={(e: ChangeEvent<HTMLInputElement>) =>
        onChange(e.target.value)
      }
      className="input"
    />
  );
}
