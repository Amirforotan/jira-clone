"use client";

import { useGetTasks } from "@/features/tasks/api/use-get-tasks";
import { useGetProjects } from "@/features/projects/api/use-get-projects";
import { useGetWorkspaceAnalytics } from "@/features/workspaces/api/use-get-workspace-analytics";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { PageLoader } from "@/components/page-loader";
import { PageError } from "@/components/page-error";
import { Analytics } from "@/components/analytics";
import { TaskList } from "@/components/task-list";
import { ProjectList } from "@/components/project-list";

export const WorkspaceIdClient = () => {
  const workspaceId = useWorkspaceId();

  const {
    data: analytics,
    isLoading: isLoadingAnalytics,
  } = useGetWorkspaceAnalytics({
    workspaceId,
  });

  const {
    data: tasks,
    isLoading: isLoadingTasks,
  } = useGetTasks({
    workspaceId,
  });

  const {
    data: projects,
    isLoading: isLoadingProjects,
  } = useGetProjects({
    workspaceId,
  });

  const isLoading =
    isLoadingAnalytics ||
    isLoadingTasks ||
    isLoadingProjects;

  if (isLoading) {
    return <PageLoader />;
  }

  if (!analytics || !tasks || !projects) {
    return (
      <PageError message="We couldn’t load the workspace data. Please try again." />
    );
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <Analytics data={analytics} />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
        <TaskList
          data={tasks.rows}
          total={tasks.total}
        />

        <ProjectList
          data={projects.rows}
          total={projects.total}
        />
      </div>
    </div>
  );
};
