import { redirect } from "next/navigation";

import { getCurrent } from "@/features/auth/queries";
import { getWorkspace } from "@/features/workspaces/queries";

import { EditWorkspaceForm } from "@/features/workspaces/components/edit-workspace-form";
import { WorkspaceView } from "@/features/workspaces/components/workspace-view";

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

  /*
   * ADMIN
   *
   * Admins can edit workspace information,
   * manage invite links and access the danger zone.
   */
  if (workspace.isAdmin) {
    return (
      <div className="w-full lg:max-w-xl">
        <EditWorkspaceForm
          initialValues={{
            $id: workspace.$id,
            name: workspace.name,
            imageUrl: workspace.imageUrl,
            inviteCode: workspace.inviteCode ?? "",
            isOwner: workspace.isOwner
          }}
        />
      </div>
    );
  }

  /*
   * MEMBER
   *
   * Regular members get a read-only view.
   *
   * Notice that inviteCode is NOT passed here.
   */
  return (
    <div className="w-full lg:max-w-xl">
      <WorkspaceView
        workspace={{
          $id: workspace.$id,
          name: workspace.name,
          imageUrl: workspace.imageUrl,
        }}
      />
    </div>
  );
};

export default WorkspaceIdSettingsPage;