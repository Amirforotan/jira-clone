"use client";

import { JoinWorkspaceForm } from "@/features/workspaces/components/join-workspace-form";
import { useGetWorkspaceInfo } from "@/features/workspaces/api/use-get-workspace-info";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useInviteCode } from "@/features/workspaces/hooks/use-invite-code";

import { PageError } from "@/components/page-error";
import { PageLoader } from "@/components/page-loader";

export const WorkspaceIdJoinClient = () => {
  const workspaceId = useWorkspaceId();
  const inviteCode = useInviteCode();

  const {
    data: workspace,
    isLoading,
    error,
  } = useGetWorkspaceInfo({
    workspaceId,
    inviteCode,
  });

  if (isLoading) {
    return <PageLoader />;
  }

  const invalidInvite = error?.message === "INVALID_INVITE";

  if (!workspace && !invalidInvite) {
    return (
      <PageError message="We couldn’t load the workspace invitation. Please try again." />
    );
  }

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-xl">
        <JoinWorkspaceForm
          initialValues={workspace}
          invalidInvite={invalidInvite}
        />
      </div>
    </div>
  );
};