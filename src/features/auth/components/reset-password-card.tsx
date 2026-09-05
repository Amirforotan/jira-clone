"use client";

import { useCallback, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { resetPasswordSchema } from "../schemas";
import { useResetPassword } from "../api/use-reset-password";

import { ResetPasswordFields } from "./reset-password/reset-password-fields";
import { ResetPasswordFooter } from "./reset-password/reset-password-footer";

const resetPasswordFormSchema = resetPasswordSchema
  .omit({
    userId: true,
    secret: true,
  })
  .extend({
    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  );

type FormValues = z.infer<typeof resetPasswordFormSchema>;

interface ResetPasswordCardProps {
  userId: string;
  secret: string;
}

export const ResetPasswordCard = ({
  userId,
  secret,
}: ResetPasswordCardProps) => {
  const { mutate, isPending } = useResetPassword();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
  });

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  const onSubmit = useCallback(
    (values: FormValues) => {
      mutate({
        json: {
          userId,
          secret,
          password: values.password,
        },
      });
    },
    [mutate, userId, secret]
  );

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Reset your password
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Create a new password for your account. Make sure
          it&apos;s strong and secure.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <ResetPasswordFields
          register={register}
          errors={errors}
          password={password}
          confirmPassword={confirmPassword}
          showPassword={showPassword}
          showConfirmPassword={showConfirmPassword}
          onTogglePassword={() =>
            setShowPassword((current) => !current)
          }
          onToggleConfirmPassword={() =>
            setShowConfirmPassword(
              (current) => !current
            )
          }
        />

        <Button
          type="submit"
          disabled={isPending}
          size="lg"
          className="mt-6 h-11 w-full"
        >
          {isPending ? (
            "Resetting password..."
          ) : (
            <>
              Reset password
            </>
          )}
        </Button>
      </form>

      <ResetPasswordFooter />
    </div>
  );
};