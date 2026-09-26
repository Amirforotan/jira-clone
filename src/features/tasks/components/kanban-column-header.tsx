import {
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotDashedIcon,
  CircleDotIcon,
  CircleIcon,
  PlusIcon,
} from "lucide-react";

import { snakeCaseToTitleCase } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { TaskStatus } from "../types";
import { useCreateTaskModal } from "../hooks/use-create-task-modal";

interface KanbanColumnHeaderProps {
  board: TaskStatus;
  taskCount: number;
};

const statusIconMap: Record<TaskStatus, React.ReactNode> = {
  [TaskStatus.BACKLOG]: (
    <CircleDashedIcon className="size-4 text-amber-600" />
  ),

  [TaskStatus.TODO]: (
    <CircleIcon className="size-4 text-slate-500" />
  ),

  [TaskStatus.IN_PROGRESS]: (
    <CircleDotDashedIcon className="size-4 text-blue-600" />
  ),

  [TaskStatus.IN_REVIEW]: (
    <CircleDotIcon className="size-4 text-violet-600" />
  ),

  [TaskStatus.DONE]: (
    <CircleCheckIcon className="size-4 text-emerald-600" />
  ),
};

export const KanbanColumnHeader = ({
  board,
  taskCount,
}: KanbanColumnHeaderProps) => {
  const { open } = useCreateTaskModal();

  const icon = statusIconMap[board];

  return (
    <div className="flex h-12 items-center justify-between border-b border-border/70 px-3">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-background">
          {icon}
        </div>

        <h2 className="truncate text-sm font-semibold tracking-tight">
          {snakeCaseToTitleCase(board)}
        </h2>

        <span
          className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground"
        >
          {taskCount}
        </span>
      </div>

      <Button
        onClick={() => open(board)}
        variant="ghost"
        size="icon"
        className="size-7 shrink-0 text-muted-foreground hover:bg-background hover:text-foreground"
      >
        <PlusIcon className="size-4" />
      </Button>
    </div>
  );
};