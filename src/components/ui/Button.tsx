"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "font-heading font-bold uppercase tracking-wider cursor-pointer select-none inline-flex items-center justify-center gap-2 transition-all duration-200";

  const variants = {
    primary:
      "bg-forest text-white border-2 border-forest shadow-[3px_3px_0px_#1E3D29] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    secondary:
      "bg-cream text-forest border-2 border-forest shadow-[3px_3px_0px_#1E3D29] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
    outline:
      "bg-transparent text-forest border-2 border-forest hover:bg-forest hover:text-white",
    ghost:
      "bg-transparent text-black underline underline-offset-4 hover:text-muted-gray",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
