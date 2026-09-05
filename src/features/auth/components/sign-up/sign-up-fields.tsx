"use client";

import type {
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";

import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { PasswordField } from "../shared/password-field";

interface SignUpFieldsProps {
  register: UseFormRegister<SignUpFormValues>;
  errors: FieldErrors<SignUpFormValues>;
  password: string;
  confirmPassword: string;
  showPassword: boolean;
  showConfirmPassword: boolean;
  onTogglePassword: () => void;
  onToggleConfirmPassword: () => void;
}

export interface SignUpFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const SignUpFields = ({
  register,
  errors,
  password,
  confirmPassword,
  showPassword,
  showConfirmPassword,
  onTogglePassword,
  onToggleConfirmPassword,
}: SignUpFieldsProps) => {
  return (
    <FieldSet>
      <FieldGroup className="gap-5">
        <Field
          orientation="vertical"
          data-invalid={!!errors.name}
        >
          <FieldLabel htmlFor="name">Full name</FieldLabel>

          <FieldContent>
            <Input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className="h-11"
              {...register("name")}
            />

            <FieldError errors={[errors.name]} />
          </FieldContent>
        </Field>

        <Field
          orientation="vertical"
          data-invalid={!!errors.email}
        >
          <FieldLabel htmlFor="email">Email address</FieldLabel>

          <FieldContent>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11"
              {...register("email")}
            />

            <FieldError errors={[errors.email]} />
          </FieldContent>
        </Field>

        <PasswordField
          id="password"
          label="Password"
          placeholder="Create a password"
          value={password}
          error={errors.password}
          showPassword={showPassword}
          onToggleVisibility={onTogglePassword}
          register={register("password")}
          showStrength
        />

        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          placeholder="Repeat your password"
          value={confirmPassword}
          password={password}
          error={errors.confirmPassword}
          showPassword={showConfirmPassword}
          onToggleVisibility={onToggleConfirmPassword}
          register={register("confirmPassword")}
        />
      </FieldGroup>
    </FieldSet>
  );
};