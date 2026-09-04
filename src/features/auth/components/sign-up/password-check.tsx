"use client";

import { Check } from "lucide-react";

interface PasswordCheckProps {
  checked: boolean;
  label: string;
}

export const PasswordCheck = ({
  checked,
  label,
}: PasswordCheckProps) => {
  return (
    <div
      className={`flex items-center gap-1.5 text-xs transition-colors ${
        checked
          ? "text-emerald-600"
          : "text-muted-foreground"
      }`}
    >
      {checked ? (
        <Check className="size-3.5 shrink-0" />
      ) : (
        <div className="size-3.5 shrink-0 rounded-full border" />
      )}

      <span>{label}</span>
    </div>
  );
};