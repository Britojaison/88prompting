"use client";

import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  loading = false,
  disabled = false,
  fullWidth = false,
}: ButtonProps) {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition-all duration-200 select-none";

  const variants = {
    primary:
      "bg-gradient-to-r from-indigo-500 to-sky-400 text-white shadow-lg hover:shadow-indigo-500/40",
    secondary:
      "border border-white/20 text-white hover:bg-white/5",
    danger:
      "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30",
  };

  const disabledStyle = "opacity-60 cursor-not-allowed";

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={[
        baseStyle,
        variants[variant],
        fullWidth ? "w-full" : "",
        disabled || loading ? disabledStyle : "",
      ].join(" ")}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
