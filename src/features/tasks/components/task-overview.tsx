import {
  CalendarDaysIcon,
  ClipboardIcon,
  FolderKanbanIcon,
  UserRoundIcon,
} from "lucide-react";

import { MemberAvatar } from "@/features/members/components/member-avatar";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { Task } from "../types";
import { TaskDate } from "./task-date";

import { snakeCaseToTitleCase } from "@/lib/utils";

interface TaskOverviewProps {
  task: Task;
}

interface PropertyProps {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}

const Property = ({
  icon,
  label,
  children,
}: PropertyProps) => {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
        {icon}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-xs font-medium text-muted-foreground">
          {label}
        </p>

        <div className="min-h-5 text-sm font-medium text-foreground">
          {children}
        </div>
      </div>
    </div>
  );
};

export const TaskOverview = ({
  task,
}: TaskOverviewProps) => {
  return (
    <aside className="rounded-xl border bg-card">
      <div className="px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Task details
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            Key information about this task.
          </p>
        </div>
      </div>

      <Separator />

      <div className="space-y-5 px-5 py-5">
        <Property
          icon={<UserRoundIcon className="size-4" />}
          label="Assignee"
        >
          <div className="flex min-w-0 items-center gap-2">
            <MemberAvatar
              name={task.assignee.name}
              className="size-6 shrink-0"
            />

            <span className="truncate">
              {task.assignee.name}
            </span>
          </div>
        </Property>

        <Property
          icon={<ClipboardIcon className="size-4" />}
          label="Status"
        >
          <Badge
            variant={task.status}
            className="font-medium"
          >
            {snakeCaseToTitleCase(task.status)}
          </Badge>
        </Property>

        <Property
          icon={<CalendarDaysIcon className="size-4" />}
          label="Due date"
        >
          <TaskDate
            value={task.dueDate}
            className="text-sm font-medium"
          />
        </Property>

        <Property
          icon={<FolderKanbanIcon className="size-4" />}
          label="Project"
        >
          <div className="flex min-w-0 items-center gap-2">
            <ProjectAvatar
              name={task.project.name}
              image={task.project.imageUrl}
              className="size-6 shrink-0"
            />

            <span className="truncate">
              {task.project.name}
            </span>
          </div>
        </Property>
      </div>

      <Separator />

      <div className="px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-muted-foreground">
            Task ID
          </span>

          <code
            title={task.$id}
            className="max-w-40 truncate rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
          >
            {task.$id}
          </code>
        </div>
      </div>
    </aside>
  );
};