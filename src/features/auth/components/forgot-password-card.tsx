"use client";

import Link from "next/link";
import { useCallback } from "react";
import { z } from "zod";
import { ArrowLeft, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { forgotPasswordSchema } from "../schemas";
import { useForgotPassword } from "../api/use-forgot-password";

type FormValues = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordCard = () => {
  const { mutate, isPending } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = useCallback(
    (values: FormValues) => {
      mutate({
        json: values,
      });
    },
    [mutate]
  );

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Forgot your password?
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          No worries. Enter the email address associated with your
          account and we&apos;ll send you a link to reset your
          password.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FieldSet>
          <FieldGroup>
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
                    disabled={isPending}
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                </div>

                {errors.email && (
                  <FieldError>
                    {errors.email.message}
                  </FieldError>
                )}
              </FieldContent>
            </Field>
          </FieldGroup>
        </FieldSet>

        <Button
          type="submit"
          disabled={isPending}
          size="lg"
          className="mt-6 h-11 w-full"
        >
          {isPending ? (
            "Sending..."
          ) : (
            "Send reset link"
          )}
        </Button>
      </form>

      {/* Back to Sign In */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordCard;