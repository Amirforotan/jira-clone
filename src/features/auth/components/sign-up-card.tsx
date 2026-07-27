"use client";

import { useCallback } from "react";
import Link from "next/link";
import { z } from "zod";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { DottedSeparator } from "@/components/dotted-separator";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { registerSchema } from "../schemas";
import { useRegister } from "../api/use-register";

type FormValues = z.infer<typeof registerSchema>;

export const SignUpCard = () => {
  const { mutate, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = useCallback((values: FormValues) => {
    // TODO: Connect sign-up API or mutation here.
    mutate({ json: values });
  }, []);

  return (
    <Card className="w-full border-none shadow-none md:w-121.75">
      <CardHeader className="p-7 text-center">
        <div className="flex flex-col items-center gap-2">
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription className="max-w-sm">
            By signing up, you agree to our{" "}
            <Link href="/privacy" className="text-blue-700 hover:underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-blue-700 hover:underline">
              Terms of Service
            </Link>
          </CardDescription>
        </div>
      </CardHeader>

      <div className="mb-2 px-7">
        <DottedSeparator />
      </div>

      <CardContent className="p-7">
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldSet>
            <FieldGroup>
              <Field orientation="vertical" data-invalid={!!errors.name}>
                <FieldLabel htmlFor="name">Full name</FieldLabel>
                <FieldContent>
                  <Input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    {...register("name")}
                  />
                  <FieldError errors={[errors.name]} />
                </FieldContent>
              </Field>

              <Field orientation="vertical" data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email address</FieldLabel>
                <FieldContent>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    {...register("email")}
                  />
                  <FieldError errors={[errors.email]} />
                </FieldContent>
              </Field>

              <Field orientation="vertical" data-invalid={!!errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <FieldContent>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Enter password"
                    {...register("password")}
                  />
                  <FieldError errors={[errors.password]} />
                </FieldContent>
              </Field>
            </FieldGroup>
          </FieldSet>

          <Button type="submit" disabled={isPending} size="lg" className="w-full">
            {isPending ? "Creating account..." : "Sign Up"}
          </Button>
        </form>
      </CardContent>

      <div className="px-7">
        <DottedSeparator />
      </div>

      <CardContent className="flex flex-col gap-y-4 px-7">
        <Button
          type="button"
          disabled={isPending}
          variant="secondary"
          size="lg"
          className="w-full"
        >
          <FcGoogle className="mr-2 size-5" />
          Sign up with Google
        </Button>

        <Button
          type="button"
          disabled={isPending}
          variant="secondary"
          size="lg"
          className="w-full"
        >
          <FaApple className="mr-2 size-5" />
          Sign up with Apple
        </Button>
      </CardContent>

      <CardContent className="p-7 flex items-center justify-center">
        <p>
          Alredy have an account?{" "}
          <Link href="/sign-in">
            <span className="text-blue-700">Sign in</span>
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};
