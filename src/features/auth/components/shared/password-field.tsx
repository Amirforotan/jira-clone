"use client";

import type { FieldError } from "react-hook-form";
import type { UseFormRegisterReturn } from "react-hook-form";

import {
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  X,
} from "lucide-react";

import {
  Field,
  FieldContent,
  FieldError as FormFieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { PasswordStrength } from "./password-strength";

interface PasswordFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
  showPassword: boolean;
  onToggleVisibility: () => void;
  showStrength?: boolean;
  password?: string;
}

export const PasswordField = ({
  id,
  label,
  placeholder,
  value,
  register,
  error,
  showPassword,
  onToggleVisibility,
  showStrength = false,
  password,
}: PasswordFieldProps) => {
  const isConfirmField = id === "confirmPassword";

  const passwordsMatch =
    isConfirmField &&
    value.length > 0 &&
    password === value;

  const passwordsDoNotMatch =
    isConfirmField &&
    value.length > 0 &&
    password !== value;

  return (
    <Field
      orientation="vertical"
      data-invalid={!!error}
    >
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      <FieldContent>
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            id={id}
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder={placeholder}
            className="h-11 px-10 pr-10"
            {...register}
          />

          <button
            type="button"
            aria-label={
              showPassword
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
            onClick={onToggleVisibility}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>

        <FormFieldError errors={[error]} />

        {showStrength && value && (
          <PasswordStrength password={value} />
        )}

        {isConfirmField &&
          !error &&
          value &&
          (passwordsMatch ? (
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-600">
              <Check className="size-3.5" />
              Passwords match
            </div>
          ) : (
            passwordsDoNotMatch && (
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
                <X className="size-3.5" />
                Passwords do not match
              </div>
            )
          ))}
      </FieldContent>
    </Field>
  );
};