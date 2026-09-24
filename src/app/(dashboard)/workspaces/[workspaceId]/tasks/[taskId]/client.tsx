"use client";

import { PageError } from "@/components/page-error";
import { PageLoader } from "@/components/page-loader";

import { useGetTask } from "@/features/tasks/api/use-get-task";
import { useTaskId } from "@/features/tasks/hooks/use-task-id";

import { TaskBreadcrumbs } from "@/features/tasks/components/task-bread-crumbs";
import { TaskOverview } from "@/features/tasks/components/task-overview";
import { TaskDescription } from "@/features/tasks/components/task-description";

export const TaskIdClient = () => {
  const taskId = useTaskId();

  const { data, isLoading } = useGetTask({
    taskId,
  });

  if (isLoading) {
    return <PageLoader />;
  }

  if (!data) {
    return <PageError message="Task not found" />;
  }

  return (
    <div className="mx-auto w-full max-w-7xl">
      <TaskBreadcrumbs
        project={data.project}
        task={data}
      />

      <div className="mt-8">
        <div className="flex flex-col gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Task
            </span>

            <span className="text-xs text-muted-foreground/60">
              #{data.$id.slice(-6)}
            </span>
          </div>

          <h1 className="max-w-4xl truncate text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {data.name}
          </h1>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <TaskDescription task={data} />

        <TaskOverview task={data} />
      </div>
    </div>
  );
};