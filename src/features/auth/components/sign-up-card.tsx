"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { registerSchema } from "../schemas";
import { useRegister } from "../api/use-register";

import { SignUpFields } from "./sign-up/sign-up-fields";
import { SignUpSocial } from "./sign-up/sign-up-social";
import { SignUpFooter } from "./sign-up/sign-up-footer";
import { ArrowRight } from "lucide-react";

const signUpFormSchema = registerSchema
  .extend({
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof signUpFormSchema>;

export const SignUpCard = () => {
  const { mutate, isPending } = useRegister();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
  });

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  const onSubmit = useCallback(
    (values: FormValues) => {
      const { confirmPassword: _, ...registerValues } = values;

      mutate({
        json: registerValues,
      });
    },
    [mutate]
  );

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Create your account
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Start managing your projects and collaborate with your team.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <SignUpFields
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
            setShowConfirmPassword((current) => !current)
          }
        />

        <Button
          type="submit"
          disabled={isPending}
          size="lg"
          className="mt-6 h-11 w-full"
        >
          {isPending ? (
            "Creating account..."
          ) : (
            <>
              Create account
              <ArrowRight className="ml-2 size-4" />
            </>
          )}
        </Button>
      </form>

      <SignUpFooter />

      <SignUpSocial disabled={isPending} />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-foreground underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
};
