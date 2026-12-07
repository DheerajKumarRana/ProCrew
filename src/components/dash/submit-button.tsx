"use client";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";

export function SubmitButton({
  children,
  pendingText,
  className,
  confirm,
  name,
  value,
  variant = "gold",
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
  confirm?: string;
  name?: string;
  value?: string;
  variant?: "gold" | "ghost" | "danger";
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      name={name}
      value={value}
      disabled={pending}
      onClick={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
      className={cn(
        variant === "gold" && "btn-gold",
        variant === "ghost" && "btn-ghost",
        variant === "danger" && "btn border border-bad/40 text-bad hover:bg-bad/10",
        "!px-4 !py-2",
        className
      )}
    >
      {pending ? pendingText ?? "Working…" : children}
    </button>
  );
}
