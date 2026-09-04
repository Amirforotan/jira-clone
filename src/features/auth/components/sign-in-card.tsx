"use client";

import Link from "next/link";
import { useCallback } from "react";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { loginSchema } from "../schemas";
import { useLogin } from "../api/use-login";

import { SignInFields } from "./sign-in/sign-in-fields";
import { SignInSocial } from "./sign-in/sign-in-social";

type FormValues = z.infer<typeof loginSchema>;

export const SignInCard = () => {
  const { mutate, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = useCallback(
    (values: FormValues) => {
      mutate({ json: values });
    },
    [mutate]
  );

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome back
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Sign in to your account to continue to your workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <SignInFields
          register={register}
          errors={errors}
        />

        <Button
          type="submit"
          disabled={isPending}
          size="lg"
          className="mt-6 h-11 w-full"
        >
          {isPending ? (
            "Signing in..."
          ) : (
            <>
              Sign in
              <ArrowRight className="ml-2 size-4" />
            </>
          )}
        </Button>
      </form>

      <SignInSocial disabled={isPending} />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-foreground underline-offset-4 hover:underline"
        >
          Create one
        </Link>
      </p>
    </div>
  );
};
