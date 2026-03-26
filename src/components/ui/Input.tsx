"use client";

import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-2 text-label text-text-light">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full px-4 py-3 bg-transparent border-[0.5px] border-petal-mid rounded-luxury",
            "font-sans text-sm font-light text-text-dark",
            "placeholder:text-text-light",
            "focus:outline-none focus:border-gold",
            "transition-colors duration-300",
            error && "border-error",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-[11px] text-error">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
