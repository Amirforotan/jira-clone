"use client";

import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import { Button } from "@/components/ui/button";

interface SignInSocialProps {
  disabled?: boolean;
}

export const SignInSocial = ({
  disabled = false,
}: SignInSocialProps) => {
  return (
    <div className="mt-7">
      <div className="mb-4 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />

        <span className="text-xs font-medium text-muted-foreground">
          OR CONTINUE WITH
        </span>

        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          disabled={disabled}
          variant="outline"
          size="lg"
          className="h-11"
        >
          <FcGoogle className="mr-2 size-5" />
          Google
        </Button>

        <Button
          type="button"
          disabled={disabled}
          variant="outline"
          size="lg"
          className="h-11"
        >
          <FaApple className="mr-2 size-5" />
          Apple
        </Button>
      </div>
    </div>
  );
};