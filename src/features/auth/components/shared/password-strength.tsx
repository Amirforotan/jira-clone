"use client";

import usePasswordStrength from "../../hooks/use-password-strength";

import { PasswordCheck } from "../sign-up/password-check";

interface PasswordStrengthProps {
  password: string;
}

export const PasswordStrength = ({
  password,
}: PasswordStrengthProps) => {
  const passwordStrength = usePasswordStrength(password);

  const getLabelClassName = () => {
    switch (passwordStrength.level) {
      case "weak":
        return "text-destructive";

      case "medium":
        return "text-amber-600";

      case "strong":
        return "text-emerald-600";

      default:
        return "text-muted-foreground";
    }
  };

  const isSegmentActive = (segment: number) => {
    switch (passwordStrength.level) {
      case "weak":
        return segment === 1;

      case "medium":
        return segment <= 2;

      case "strong":
        return segment <= 3;

      default:
        return false;
    }
  };

  const getSegmentClassName = () => {
    switch (passwordStrength.level) {
      case "weak":
        return "bg-destructive";

      case "medium":
        return "bg-amber-500";

      case "strong":
        return "bg-emerald-500";

      default:
        return "bg-muted";
    }
  };

  return (
    <div className="mt-2.5 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Password strength
        </span>

        <span
          className={`text-xs font-medium ${getLabelClassName()}`}
        >
          {passwordStrength.label}
        </span>
      </div>

      <div className="flex gap-1.5">
        {[1, 2, 3].map((segment) => (
          <div
            key={segment}
            className={`h-1.5 flex-1 rounded-full transition-all ${
              isSegmentActive(segment)
                ? getSegmentClassName()
                : "bg-muted"
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
        <PasswordCheck
          checked={passwordStrength.checks.minLength}
          label="At least 8 characters"
        />

        <PasswordCheck
          checked={passwordStrength.checks.hasLowercase}
          label="Lowercase letter"
        />

        <PasswordCheck
          checked={passwordStrength.checks.hasUppercase}
          label="Uppercase letter"
        />

        <PasswordCheck
          checked={passwordStrength.checks.hasNumber}
          label="Number"
        />

        <PasswordCheck
          checked={passwordStrength.checks.hasSpecialCharacter}
          label="Special character"
        />
      </div>
    </div>
  );
};