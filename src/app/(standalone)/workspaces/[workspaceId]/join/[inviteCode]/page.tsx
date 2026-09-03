import { redirect } from "next/navigation";

import { getCurrent } from "@/features/auth/queries";
import { getWorkspaceInfo } from "@/features/workspaces/queries";
import { JoinWorkspaceForm } from "@/features/workspaces/components/join-workspace-form";

interface WorkspaceIdJoinPageProps {
  params: Promise<{
    workspaceId: string;
    inviteCode: string;
  }>;
}

const WorkspaceIdJoinPage = async ({
  params,
}: WorkspaceIdJoinPageProps) => {
  const user = await getCurrent();

  if (!user) {
    redirect("/sign-in");
  }

  const { workspaceId, inviteCode } = await params;

  const result = await getWorkspaceInfo({
    workspaceId,
    inviteCode,
  });

  if (result.status === "not-found") {
    redirect("/");
  }

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-xl">
        <JoinWorkspaceForm
          initialValues={
            result.status === "success"
              ? result.data
              : undefined
          }
          invalidInvite={result.status === "invalid-invite"}
        />
      </div>
    </div>
  );
};

export default WorkspaceIdJoinPage;