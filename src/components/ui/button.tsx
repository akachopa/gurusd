import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "yellow";
  size?: "sm" | "md" | "lg";
};

export function Button({ className, variant = "primary", size = "md", ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition disabled:opacity-60",
        "min-h-11 px-4",
        size === "sm" && "min-h-10 text-sm px-3",
        size === "lg" && "min-h-12 text-base px-5",
        variant === "primary" && "bg-blue-deep text-white hover:bg-[#173a70]",
        variant === "secondary" && "bg-white text-ink border border-line hover:bg-slate-50",
        variant === "ghost" && "bg-transparent text-ink hover:bg-white/70",
        variant === "danger" && "bg-danger text-white",
        variant === "yellow" && "bg-yellow text-navy hover:brightness-95",
        className,
      )}
      {...props}
    />
  );
}
