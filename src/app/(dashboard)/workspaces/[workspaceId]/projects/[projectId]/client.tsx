"use client";

import Link from "next/link";
import { SquarePen } from "lucide-react";


import { useProjectId } from "@/features/projects/hooks/use-project-id";
import { useGetProject } from "@/features/projects/api/use-get-project";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";
import { TaskViewSwitcher } from "@/features/tasks/components/task-view-switcher";

import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/page-loader";
import { PageError } from "@/components/page-error";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

export const ProjectIdClient = () => {
  const workspaceId = useWorkspaceId();
  const projectId = useProjectId();
  const { data, isLoading } = useGetProject({ projectId });

  if (isLoading) {
    return <PageLoader />
  }

  if (!data) {
    return <PageError message="We couldn’t find this project. It may have been deleted or you may not have access to it." />
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <ProjectAvatar
            name={data?.name}
            image={data.imageUrl}
            className="size-8"
          />
          <p className="text-lg font-semibold">{data.name}</p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          nativeButton={false}
          render={
            <Link
              href={`/workspaces/${workspaceId}/projects/${data.$id}/settings`}
            />
          }
        >
          <SquarePen className="size-4 mr-2" />
          <span>Edit Project</span>
        </Button>
      </div>
      <TaskViewSwitcher hideProjectFilter />
    </div>
  )
};