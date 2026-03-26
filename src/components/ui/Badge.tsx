"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "new" | "bestseller" | "limited" | "sale" | "default";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  const variants = {
    new: "bg-rose text-blush",
    bestseller: "bg-gold-pale text-text-dark",
    limited: "bg-petal text-rose border-[0.5px] border-rose",
    sale: "bg-gold-pale text-amber-800 border-[0.5px] border-gold",
    default: "bg-gold-pale text-rose italic",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[10px] font-sans font-normal uppercase tracking-[0.15em] rounded-sm",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
