"use client";

import Link from "next/link";
import { SquarePen } from "lucide-react";


import { useProjectId } from "@/features/projects/hooks/use-project-id";
import { useGetProject } from "@/features/projects/api/use-get-project";
import { useGetProjectAnalytics } from "@/features/projects/api/use-get-project-analytics";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";
import { TaskViewSwitcher } from "@/features/tasks/components/task-view-switcher";

import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/page-loader";
import { PageError } from "@/components/page-error";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { Analytics } from "@/components/analytics";

export const ProjectIdClient = () => {
  const workspaceId = useWorkspaceId();
  const projectId = useProjectId();
  const { data: project, isLoading: isLoadingProject } = useGetProject({ projectId });
  const { data: analytics, isLoading: isLoadingAnalytics } = useGetProjectAnalytics({ projectId });

  const isLoading = isLoadingProject || isLoadingAnalytics;

  if (isLoading) {
    return <PageLoader />
  }

  if (!project || !analytics) {
    return <PageError message="We couldn’t find this project. It may have been deleted or you may not have access to it." />
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <ProjectAvatar
            name={project?.name}
            image={project.imageUrl}
            className="size-8"
          />
          <p className="text-lg font-semibold">{project.name}</p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          nativeButton={false}
          render={
            <Link
              href={`/workspaces/${workspaceId}/projects/${project.$id}/settings`}
            />
          }
        >
          <SquarePen className="size-4 mr-2" />
          <span>Edit Project</span>
        </Button>
      </div>
      <Analytics data={analytics} />
      <TaskViewSwitcher hideProjectFilter />
    </div>
  )
};