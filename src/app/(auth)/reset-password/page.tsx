import { redirect } from "next/navigation";

import { getCurrent } from "@/features/auth/queries";
import { ResetPasswordCard } from "@/features/auth/components/reset-password-card";


interface ResetPasswordPageProps {
  searchParams: Promise<{
    userId?: string;
    secret?: string;
  }>;
}

const ResetPasswordPage = async ({
  searchParams,
}: ResetPasswordPageProps) => {
  const user = await getCurrent();

  if (user) {
    redirect("/");
  }

  const { userId, secret } = await searchParams;

  if (!userId || !secret) {
    redirect("/forgot-password");
  }

  return (
    <ResetPasswordCard
      userId={userId}
      secret={secret}
    />
  );
};

export default ResetPasswordPage;