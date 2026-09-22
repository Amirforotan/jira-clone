import { MoreHorizontalIcon } from "lucide-react";

import { TaskDate } from "./task-date";
import { TaskActions } from "./task-actions";

import { MemberAvatar } from "@/features/members/components/member-avatar";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";

import { Task } from "../types";

interface KanbanCardProps {
  task: Task;
};

export const KanbanCard = ({
  task,
}: KanbanCardProps) => {
  return (
    <div
      className="group mb-2 rounded-lg border border-border/70 bg-background p-3 shadow-xs transition-all duration-200 hover:-translate-y-px hover:border-border hover:shadow-sm"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <p
          className="min-w-0 flex-1 text-sm font-medium leading-5 text-foreground line-clamp-2"
        >
          {task.name}
        </p>

        <TaskActions
          id={task.$id}
          projectId={task.projectId}
        >
          <span
            className="-mr-1 -mt-1 flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-all hover:bg-muted hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100"
            aria-label="Task actions"
          >
            <MoreHorizontalIcon className="size-4" />
          </span>
        </TaskActions>
      </div>

      {/* Project */}
      <div className="mt-3 flex min-w-0 items-center gap-2">
        <ProjectAvatar
          name={task.project.name}
          image={task.project.imageUrl}
          fallbackClassName="text-[10px]"
        />

        <span className="min-w-0 truncate text-xs font-medium text-muted-foreground">
          {task.project.name}
        </span>
      </div>

      {/* Metadata */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/60 pt-3">
        <div className="flex min-w-0 items-center gap-2">
          <MemberAvatar
            name={task.assignee.name}
            fallbackClassName="text-[10px]"
          />

          <span className="truncate text-xs text-muted-foreground">
            {task.assignee.name}
          </span>
        </div>

        <TaskDate
          value={task.dueDate}
          className="shrink-0 text-xs"
        />
      </div>
    </div>
  );
};