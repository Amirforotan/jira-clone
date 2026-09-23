import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

import { MemberAvatar } from "@/features/members/components/member-avatar";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";
import { Project } from "@/features/projects/types";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { TaskStatus } from "../types";

interface EventCardProps {
  title: string;
  assignee: string;
  project: Project;
  status: TaskStatus;
  id: string;
}

const statusColorMap: Record<TaskStatus, string> = {
  [TaskStatus.TODO]:
    "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700",

  [TaskStatus.IN_PROGRESS]:
    "border-blue-200 bg-blue-100 text-blue-700 hover:bg-blue-200 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900",

  [TaskStatus.IN_REVIEW]:
    "border-violet-200 bg-violet-100 text-violet-700 hover:bg-violet-200 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-300 dark:hover:bg-violet-900",

  [TaskStatus.DONE]:
    "border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-900",

  [TaskStatus.BACKLOG]:
    "border-amber-200 bg-amber-100 text-amber-700 hover:bg-amber-200 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300 dark:hover:bg-amber-900",
};

export const EventCard = ({
  title,
  assignee,
  project,
  status,
  id,
}: EventCardProps) => {
  const workspaceId = useWorkspaceId();
  const router = useRouter();

  const handleClick = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    e.stopPropagation();

    router.push(`/workspaces/${workspaceId}/tasks/${id}`);
  };

  return (
    <div className="px-1">
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        className={cn(
          "group w-full cursor-pointer rounded-md border px-2 py-1.5 text-xs",
          "transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
          statusColorMap[status]
        )}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <ProjectAvatar
            image={project.imageUrl}
            name={project.name}
            className="size-4 shrink-0 rounded-lg"
            fallbackClassName="text-[10px]"
          />

          <p className="min-w-0 flex-1 truncate font-medium">
            {title}
          </p>
        </div>

        <div className="mt-1 flex min-w-0 items-center gap-1.5">
          <MemberAvatar
            name={assignee}
            className="size-4 shrink-0"
            fallbackClassName="text-[9px]"
          />

          <p className="min-w-0 truncate text-[11px] opacity-70">
            {assignee}
          </p>
        </div>
      </div>
    </div>
  );
};