"use client";

import { useMemo } from "react";

type PasswordStrengthLevel = "empty" | "weak" | "medium" | "strong";

interface PasswordStrengthResult {
  score: number;
  level: PasswordStrengthLevel;
  label: string;
  percentage: number;
  checks: {
    minLength: boolean;
    hasLowercase: boolean;
    hasUppercase: boolean;
    hasNumber: boolean;
    hasSpecialCharacter: boolean;
  };
}

const usePasswordStrength = (
  password: string
): PasswordStrengthResult => {
  return useMemo(() => {
    const checks = {
      minLength: password.length >= 8,
      hasLowercase: /[a-z]/.test(password),
      hasUppercase: /[A-Z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecialCharacter: /[^A-Za-z0-9]/.test(password),
    };

    if (!password) {
      return {
        score: 0,
        level: "empty",
        label: "",
        percentage: 0,
        checks,
      };
    }

    const score = Object.values(checks).filter(Boolean).length;

    if (score <= 2) {
      return {
        score,
        level: "weak",
        label: "Weak",
        percentage: 33,
        checks,
      };
    }

    if (score <= 4) {
      return {
        score,
        level: "medium",
        label: "Medium",
        percentage: 66,
        checks,
      };
    }

    return {
      score,
      level: "strong",
      label: "Strong",
      percentage: 100,
      checks,
    };
  }, [password]);
};

export default usePasswordStrength;