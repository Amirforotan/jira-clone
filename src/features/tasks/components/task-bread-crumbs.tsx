"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ChevronRightIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Project } from "@/features/projects/types";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { Task } from "../types";
import { useDeleteTask } from "../api/use-delete-task";
import { useConfirm } from "@/hooks/use-confirm";
import { useEditTaskModal } from "../hooks/use-edit-task-modal";

interface TaskBreadcrumbsProps {
  project: Project;
  task: Task;
}

export const TaskBreadcrumbs = ({
  project,
  task,
}: TaskBreadcrumbsProps) => {
  const router = useRouter();
  const workspaceId = useWorkspaceId();

  const { open } = useEditTaskModal();

  const { mutate, isPending } = useDeleteTask();

  const [ConfirmDialog, confirm] = useConfirm(
    "Delete Task?",
    "This will permanently delete the task and all of its associated data. This action cannot be undone.",
    "destructive",
  );

  const handleDeleteTask = async () => {
    const ok = await confirm();

    if (!ok) return;

    mutate(
      {
        param: {
          taskId: task.$id,
        },
      },
      {
        onSuccess: () => {
          router.push(`/workspaces/${workspaceId}/tasks`);
        },
      },
    );
  };

  return (
    <>
      {ConfirmDialog}

      <div className="flex min-w-0 items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-1"
        >
          <Link
            href={`/workspaces/${workspaceId}/projects/${project.$id}`}
            className="group flex min-w-0 items-center gap-2 rounded-md px-1.5 py-1 transition-colors hover:bg-muted"
          >
            <ProjectAvatar
              name={project.name}
              image={project.imageUrl}
              className="size-6 shrink-0"
            />

            <span className="max-w-32 truncate text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground sm:max-w-48 lg:max-w-64">
              {project.name}
            </span>
          </Link>

          <ChevronRightIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground/50"
          />

          <Link
            href={`/workspaces/${workspaceId}/tasks`}
            className="rounded-md px-1.5 py-1 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Tasks
          </Link>

          <ChevronRightIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground/50"
          />

          <span
            aria-current="page"
            title={task.name}
            className="min-w-0 max-w-40 truncate px-1.5 py-1 text-sm font-medium text-foreground sm:max-w-64 lg:max-w-md"
          >
            {task.name}
          </span>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => open(task.$id)}
            className="h-9"
          >
            <PencilIcon className="mr-2 size-4" />
            Edit
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleDeleteTask}
            disabled={isPending}
            title="Delete Task"
            className="h-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2Icon className="size-4" />

            <span className="sr-only">
              Delete Task
            </span>
          </Button>
        </div>
      </div>
    </>
  );
};