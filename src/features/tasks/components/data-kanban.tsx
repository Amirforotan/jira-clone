import { useState } from "react";

import {
  DragDropContext,
} from "@hello-pangea/dnd";

import { Task, TaskStatus } from "../types";
import { KanbanColumnHeader } from "./kanban-column-header";

const boards: TaskStatus[] = [
  TaskStatus.BACKLOG,
  TaskStatus.TODO,
  TaskStatus.IN_PROGRESS,
  TaskStatus.IN_REVIEW,
  TaskStatus.DONE,
];

type TaskState = {
  [key in TaskStatus]: Task[];
};

interface DataKanbanProps {
  data: Task[];
};

export const DataKanban = ({
  data,
}: DataKanbanProps) => {
  const [tasks, setTasks] = useState<TaskState>(() => {
    const initialTasks: TaskState = {
      [TaskStatus.BACKLOG]: [],
      [TaskStatus.TODO]: [],
      [TaskStatus.IN_PROGRESS]: [],
      [TaskStatus.IN_REVIEW]: [],
      [TaskStatus.DONE]: [],
    };

    data.forEach((task) => {
      initialTasks[task.status].push(task);
    });

    Object.keys(initialTasks).forEach((status) => {
      initialTasks[status as TaskStatus]
        .sort((a, b) => a.position - b.position);
    });

    return initialTasks;
  });

  return (
    <DragDropContext onDragEnd={() => { }}>
      <div className="flex min-h-0 gap-3 overflow-x-auto px-1 pb-4">
        {boards.map((board) => {
          return (
            <div
              key={board}
              className="flex min-w-65 flex-1 flex-col overflow-hidden rounded-lg border border-border/70 bg-muted/30"
            >
              <KanbanColumnHeader
                board={board}
                taskCount={tasks[board].length}
              />

              <div className="min-h-105 flex-1 p-2 pt-0">
                <div className="h-full rounded-md border border-dashed border-border/60 bg-background/40" />
              </div>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};