"use client";

import Link from "next/link";

export const SignUpFooter = () => {
  return (
    <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
      By creating an account, you agree to our{" "}
      <Link
        href="/privacy"
        className="font-medium text-foreground underline-offset-4 hover:underline"
      >
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link
        href="/terms"
        className="font-medium text-foreground underline-offset-4 hover:underline"
      >
        Terms of Service
      </Link>
      .
    </p>
  );
};