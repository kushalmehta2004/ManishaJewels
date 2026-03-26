"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "text";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans text-[11px] font-normal uppercase tracking-[0.12em] transition-all duration-300 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-rose text-gold-light hover:scale-[1.02] hover:shadow-lg",
      ghost:
        "bg-transparent border-[0.5px] border-rose text-rose hover:bg-rose hover:text-blush",
      text: "bg-transparent text-rose relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[0.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full",
    };

    const sizes = {
      sm: "px-4 py-2",
      md: "px-6 py-3",
      lg: "px-8 py-4",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
