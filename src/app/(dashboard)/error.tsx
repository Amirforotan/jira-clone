"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

const ErrorPage = () => {
  return (
    <div className="flex w-full flex-1 items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-lg flex-col items-center text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="size-7 text-destructive" />
        </div>

        <div className="mt-5">
          <p className="text-sm font-medium text-muted-foreground">
            Unexpected error
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Something went wrong
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            We couldn&apos;t complete your request. Please try again or
            return to the home page and continue from there.
          </p>
        </div>

        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/" />}
            className="w-full sm:w-auto"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to home
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          If this keeps happening, please try again later.
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;