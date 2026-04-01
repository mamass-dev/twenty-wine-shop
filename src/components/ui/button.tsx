import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary: "bg-tw-wine text-white hover:bg-tw-wine-light",
  outline: "border border-tw-700 text-tw-200 hover:bg-tw-wine hover:text-white hover:border-tw-wine",
  ghost: "text-tw-wine border-b border-tw-wine-faded hover:border-tw-wine",
};

const sizes = {
  sm: "h-10 px-5",
  md: "h-12 px-8",
  lg: "h-12 px-10",
};

export function Button({ variant = "primary", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "label-md inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap",
        variant !== "ghost" && sizes[size],
        variant === "ghost" && "pb-0.5",
        variants[variant],
        props.disabled && "opacity-30 cursor-not-allowed pointer-events-none",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
