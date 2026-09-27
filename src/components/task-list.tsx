import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircle2Icon
} from "lucide-react";

import { Task } from "@/features/tasks/types";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useCreateTaskModal } from "@/features/tasks/hooks/use-create-task-modal";

import { SectionHeader } from "./section-header";
import { EmptyState } from "./empty-state";
import { Button } from "./ui/button";

interface TaskListProps {
  data: Task[];
  total: number;
}

const MAX_VISIBLE_TASKS = 5;

export const TaskList = ({
  data,
  total,
}: TaskListProps) => {
  const workspaceId = useWorkspaceId();
  const { open: createTask } = useCreateTaskModal();

  const visibleTasks = data.slice(0, MAX_VISIBLE_TASKS);

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="p-5">
        <SectionHeader
          title="Recent Tasks"
          description="Latest tasks in this workspace"
          count={total}
          icon={<CheckCircle2Icon className="size-4" />}
          onCreate={() => createTask()}
        />
      </div>

      <div className="border-t">
        {visibleTasks.length > 0 ? (
          <ul className="divide-y">
            {visibleTasks.map((task) => (
              <li key={task.$id}>
                <Link
                  href={`/workspaces/${workspaceId}/tasks/${task.$id}`}
                  className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-muted/50"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-background group-hover:text-foreground">
                    <CheckCircle2Icon className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {task.name}
                    </p>

                    <div className="mt-1 flex min-w-0 items-center gap-2">
                      <span className="max-w-37.5 truncate text-xs text-muted-foreground">
                        {task.project.name}
                      </span>

                      <span
                        aria-hidden="true"
                        className="size-1 shrink-0 rounded-full bg-border"
                      />

                      <div className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
                        <CalendarIcon className="size-3 shrink-0" />

                        <span className="truncate">
                          {formatDistanceToNow(
                            new Date(task.dueDate),
                            {
                              addSuffix: true,
                            }
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={<CheckCircle2Icon className="size-5" />}
            title="No tasks yet"
            description="Create your first task to start tracking work."
            actionLabel="Create task"
            onAction={() => createTask()}
          />
        )}
      </div>

      {total > 0 && (
        <div className="border-t bg-muted/20 p-3">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-full justify-between px-3 text-muted-foreground hover:text-foreground"
            nativeButton={false}
            render={
              <Link href={`/workspaces/${workspaceId}/tasks`} />
            }
          >
            <span>
              {total > MAX_VISIBLE_TASKS
                ? `View all ${total} tasks`
                : "View tasks"}
            </span>

            <ArrowRightIcon className="size-3.5" />
          </Button>
        </div>
      )}
    </section>
  );
};