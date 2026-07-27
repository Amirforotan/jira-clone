"use client";

import { z } from "zod";
import Link from "next/link";
import { useCallback } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../schemas";
import { DottedSeparator } from "@/components/dotted-separator";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { useLogin } from "../api/use-login";


type FormValues = z.infer<typeof loginSchema>;

export const SignInCard = () => {
  const { mutate, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = useCallback((values: FormValues) => {
    // TODO: Connect the actual login logic here (API call, mutation, ...)
    // For testing purposes only for now:
    mutate({ json: values });
  }, []);

  return (
    <Card className="w-full md:w-121.75 border-none shadow-none">
      {/* Header */}
      <CardHeader className="flex items-center justify-center text-center p-7">
        <CardTitle className="text-2xl">
          Welcome Back!
        </CardTitle>
      </CardHeader>

      <div className="px-7 mb-2">
        <DottedSeparator />
      </div>

      {/* Form */}
      <CardContent className="p-7">
        <form
          className="space-y-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FieldSet>
            <FieldGroup>
              {/* Email */}
              <Field
                orientation="vertical"
                data-invalid={!!errors.email}
              >
                <FieldLabel htmlFor="email">
                  <span>Email address</span>
                </FieldLabel>

                <FieldContent>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter email address"
                    {...register("email")}
                  />
                  <FieldError errors={[errors.email]} />
                </FieldContent>
              </Field>

              {/* Password */}
              <Field
                orientation="vertical"
                data-invalid={!!errors.password}
              >
                <FieldLabel htmlFor="password">
                  <span>Password</span>
                </FieldLabel>

                <FieldContent>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter password"
                    {...register("password")}
                  />
                  <FieldError errors={[errors.password]} />
                </FieldContent>
              </Field>
            </FieldGroup>
          </FieldSet>

          <Button
            type="submit"
            disabled={isPending}
            size="lg"
            className="w-full"
          >
            {isPending ? "Logging in..." : "Login"}
          </Button>
        </form>
      </CardContent>

      <div className="px-7">
        <DottedSeparator />
      </div>

      {/* Social logins */}
      <CardContent className="px-7 flex flex-col gap-y-4">
        <Button
          type="button"
          disabled={isPending}
          variant="secondary"
          size="lg"
          className="w-full"
        >
          <FcGoogle className="mr-2 size-5" />
          Login with Google
        </Button>
        <Button
          type="button"
          disabled={isPending}
          variant="secondary"
          size="lg"
          className="w-full"
        >
          <FaApple className="mr-2 size-5" />
          Login with Apple
        </Button>
      </CardContent>

      <CardContent className="p-7 flex items-center justify-center">
        <p>
          Don't have an account?{" "}
          <Link href="/sign-up">
            <span className="text-blue-700">Sign Up</span>
          </Link>
        </p>
      </CardContent>
    </Card>
  );
};
