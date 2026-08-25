import { redirect } from "next/navigation";

import { getCurrent } from "@/features/auth/queries";
import { getWorkspace } from "@/features/workspaces/queries";
import { EditWorkspaceForm } from "@/features/workspaces/components/edit-workspace-form";

interface WorkspaceIdSettingsPageProps {
  params: Promise<{
    workspaceId: string;
  }>;
}

const WorkspaceIdSettingsPage = async ({
  params,
}: WorkspaceIdSettingsPageProps) => {
  const user = await getCurrent();

  if (!user) {
    redirect("/sign-in");
  }

  const { workspaceId } = await params;

  const workspace = await getWorkspace({
    workspaceId,
  });

  if (!workspace) {
    redirect(`/workspaces/${workspaceId}`);
  }

  return (
    <div className="w-full lg:max-w-xl">
      <EditWorkspaceForm
        initialValues={{
          $id: workspace.$id,
          name: workspace.name,
          imageUrl: workspace.imageUrl ?? "",
          inviteCode: workspace.inviteCode,
        }}
      />
    </div>
  );
};

export default WorkspaceIdSettingsPage;