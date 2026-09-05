"use client";

import Link from "next/link";
import { useState } from "react";
import type {
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import type { SignInFormValues } from "../../types/types";

interface SignInFieldsProps {
  register: UseFormRegister<SignInFormValues>;
  errors: FieldErrors<SignInFormValues>;
}

export const SignInFields = ({
  register,
  errors,
}: SignInFieldsProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FieldSet>
      <FieldGroup className="gap-5">
        <Field
          orientation="vertical"
          data-invalid={!!errors.email}
        >
          <FieldLabel htmlFor="email">
            Email address
          </FieldLabel>

          <FieldContent>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="h-11 pl-10"
                {...register("email")}
              />
            </div>

            <FieldError errors={[errors.email]} />
          </FieldContent>
        </Field>

        <Field
          orientation="vertical"
          data-invalid={!!errors.password}
        >
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="password">
              Password
            </FieldLabel>

            <Link
              href="/forgot-password"
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Forgot password?
            </Link>
          </div>

          <FieldContent>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="h-11 px-10"
                {...register("password")}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((current) => !current)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>

            <FieldError errors={[errors.password]} />
          </FieldContent>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
};