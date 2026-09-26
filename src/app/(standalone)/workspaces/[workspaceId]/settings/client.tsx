"use client";

import { useGetWorkspace } from "@/features/workspaces/api/use-get-workspace";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { EditWorkspaceForm } from "@/features/workspaces/components/edit-workspace-form";
import { WorkspaceView } from "@/features/workspaces/components/workspace-view";

import { PageError } from "@/components/page-error";
import { PageLoader } from "@/components/page-loader";

export const WorkspaceIdSettingsClient = () => {
  const workspaceId = useWorkspaceId();
  const { data: workspace, isLoading, isError } = useGetWorkspace({ workspaceId });

  if (isLoading) {
    return <PageLoader />
  }

  if (isError || !workspace) {
    return <PageError message="We couldn’t load the workspace settings. Please try again." />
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