"use client";

import type {
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";

import {
  FieldSet,
  FieldGroup,
} from "@/components/ui/field";

import { PasswordField } from "../shared/password-field";

export interface ResetPasswordFormValues {
  password: string;
  confirmPassword: string;
}

interface ResetPasswordFieldsProps {
  register: UseFormRegister<ResetPasswordFormValues>;
  errors: FieldErrors<ResetPasswordFormValues>;
  password: string;
  confirmPassword: string;
  showPassword: boolean;
  showConfirmPassword: boolean;
  onTogglePassword: () => void;
  onToggleConfirmPassword: () => void;
}

export const ResetPasswordFields = ({
  register,
  errors,
  password,
  confirmPassword,
  showPassword,
  showConfirmPassword,
  onTogglePassword,
  onToggleConfirmPassword,
}: ResetPasswordFieldsProps) => {
  return (
    <FieldSet>
      <FieldGroup className="gap-5">
        <PasswordField
          id="password"
          label="New password"
          placeholder="Create a new password"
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
          placeholder="Repeat your new password"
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