"use client";

import { useEffect, useState } from "react";

import {
  CheckIcon,
  FileTextIcon,
  PencilIcon,
  XIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { useUpdateTask } from "../api/use-update-task";
import { Task } from "../types";

interface TaskDescriptionProps {
  task: Task;
}

export const TaskDescription = ({
  task,
}: TaskDescriptionProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(task.description ?? "");

  const { mutate, isPending } = useUpdateTask();

  useEffect(() => {
    if (!isEditing) {
      setValue(task.description ?? "");
    }
  }, [task.description, isEditing]);

  const handleEdit = () => {
    setValue(task.description ?? "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setValue(task.description ?? "");
    setIsEditing(false);
  };

  const handleSave = () => {
    mutate(
      {
        json: {
          description: value,
        },
        param: {
          taskId: task.$id,
        },
      },
      {
        onSuccess: () => {
          setIsEditing(false);
        },
      },
    );
  };

  return (
    <section className="min-w-0">
      <div className="rounded-xl border bg-card">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <FileTextIcon className="size-4" />
            </div>

            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-foreground">
                Description
              </h2>

              <p className="hidden text-xs text-muted-foreground sm:block">
                Additional information about this task.
              </p>
            </div>
          </div>

          {!isEditing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleEdit}
              className="h-8 shrink-0"
            >
              <PencilIcon className="mr-2 size-4" />
              Edit
            </Button>
          )}
        </div>

        <div className="border-t px-5 py-6">
          {isEditing ? (
            <div className="space-y-4">
              <Textarea
                autoFocus
                placeholder="Add a description..."
                value={value}
                rows={8}
                onChange={(event) => setValue(event.target.value)}
                disabled={isPending}
                className="min-h-44 resize-y"
              />

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleCancel}
                  disabled={isPending}
                >
                  <XIcon className="mr-2 size-4" />
                  Cancel
                </Button>

                <Button
                  type="button"
                  size="sm"
                  onClick={handleSave}
                  disabled={isPending}
                >
                  <CheckIcon className="mr-2 size-4" />
                  {isPending ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </div>
          ) : task.description ? (
            <div className="whitespace-pre-wrap text-sm leading-7 text-foreground">
              {task.description}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleEdit}
              className="group w-full rounded-lg border border-dashed p-6 text-left transition-colors hover:border-border hover:bg-muted/40"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <FileTextIcon className="size-4" />
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground">
                    No description yet
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Add a description to give your team more context
                    about this task.
                  </p>

                  <span className="mt-3 inline-flex text-xs font-medium text-primary">
                    Add description
                  </span>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};