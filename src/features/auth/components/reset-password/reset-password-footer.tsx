"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const ResetPasswordFooter = () => {
  return (
    <div className="mt-8 flex justify-center">
      <Link
        href="/sign-in"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to sign in
      </Link>
    </div>
  );
};