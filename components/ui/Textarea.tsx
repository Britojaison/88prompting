"use client";

import { ChangeEvent } from "react";

type TextareaProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
};

export default function Textarea({
  value,
  onChange,
  placeholder = "",
  disabled = false,
  rows = 5,
}: TextareaProps) {
  return (
    <textarea
      value={value}
      rows={rows}
      disabled={disabled}
      placeholder={placeholder}
      onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
        onChange(e.target.value)
      }
      className="textarea"
    />
  );
}
