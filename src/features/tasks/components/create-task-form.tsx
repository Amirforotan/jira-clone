"use client";

import z from "zod";
import { Controller, useForm } from "react-hook-form";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/date-picker";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { createTaskSchema } from "../schemas";
import { useCreateTask } from "../api/use-create-task";
import { MemberAvatar } from "@/features/members/components/member-avatar";
import { TaskStatus } from "../types";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";

interface CreateTaskFormProps {
  onCancel?: () => void;
  projectOptions: {
    id: string;
    name: string;
    imageUrl: string;
  }[];
  memberOptions: {
    id: string;
    name: string;
  }[];
  initialValues?: Partial<z.input<typeof createTaskSchema>>;
}

const statusOptions = [
  {
    value: TaskStatus.TODO,
    label: "Todo",
  },
  {
    value: TaskStatus.IN_PROGRESS,
    label: "In Progress",
  },
  {
    value: TaskStatus.IN_REVIEW,
    label: "In Review",
  },
  {
    value: TaskStatus.BACKLOG,
    label: "Backlog",
  },
  {
    value: TaskStatus.DONE,
    label: "Done",
  },
];

export const CreateTaskForm = ({
  onCancel,
  projectOptions,
  memberOptions,
  initialValues,
}: CreateTaskFormProps) => {
  const workspaceId = useWorkspaceId();
  const router = useRouter();
  const { mutate, isPending } = useCreateTask();

  const form = useForm<
    z.input<typeof createTaskSchema>,
    unknown,
    z.output<typeof createTaskSchema>
  >({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      workspaceId,
      name: "",
      dueDate: undefined,
      assigneeId: "",
      status: TaskStatus.TODO,
      projectId: "",
      description: "",
      ...initialValues,
    },
  });

  const onSubmit = (values: z.infer<typeof createTaskSchema>) => {
    mutate(
      {
        json: {
          ...values,
          workspaceId,
        },
      },
      {
        onSuccess: () => {
          form.reset({
            workspaceId,
            name: "",
            dueDate: undefined,
            assigneeId: "",
            status: TaskStatus.TODO,
            projectId: "",
            description: "",
          });
          onCancel?.();
        },
      }
    );
  };

  return (
    <Card className="h-full w-full border-none shadow-none">
      <CardHeader className="px-6 pb-5 pt-6 sm:px-8 sm:pt-8">
        <div className="space-y-1.5">
          <CardTitle className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl">
            Create a new Task
          </CardTitle>

          <p className="max-w-2xl text-sm leading-5 text-neutral-500">
            Create a task, assign it to a team member, and set its project,
            status, and due date.
          </p>
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-8">
            {/* Task details */}
            <section className="space-y-5">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-neutral-900">
                  Task details
                </h2>

                <p className="text-xs text-neutral-500">
                  Provide the basic information for this task.
                </p>
              </div>

              {/* Task Name */}
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.error}>
                    <div className="space-y-1.5">
                      <FieldLabel
                        htmlFor="task-name"
                        className="text-sm font-medium text-neutral-800"
                      >
                        Task name
                      </FieldLabel>

                      <Input
                        {...field}
                        id="task-name"
                        autoComplete="off"
                        disabled={isPending}
                        placeholder="e.g. Design landing page"
                        aria-invalid={!!fieldState.error}
                        className={cn(
                          "h-11 rounded-lg border-neutral-200 bg-white px-3.5 shadow-sm transition-all",
                          "placeholder:text-neutral-400",
                          "hover:border-neutral-300",
                          "focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200",
                          fieldState.error &&
                          "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                        )}
                      />

                      <FieldDescription className="text-xs text-neutral-500">
                        Choose a clear name that your team will easily
                        recognize.
                      </FieldDescription>

                      <FieldError errors={[fieldState.error]} />
                    </div>
                  </Field>
                )}
              />

              {/* Description */}
              <Controller
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.error}>
                    <div className="space-y-1.5">
                      <FieldLabel
                        htmlFor="task-description"
                        className="text-sm font-medium text-neutral-800"
                      >
                        Description
                      </FieldLabel>

                      <textarea
                        {...field}
                        id="task-description"
                        disabled={isPending}
                        placeholder="Add a description for this task..."
                        aria-invalid={!!fieldState.error}
                        rows={5}
                        className={cn(
                          "w-full resize-none rounded-lg border border-neutral-200 bg-white px-3.5 py-3 text-sm shadow-sm transition-all",
                          "placeholder:text-neutral-400",
                          "hover:border-neutral-300",
                          "focus-visible:border-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-200",
                          fieldState.error &&
                          "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                        )}
                      />

                      <FieldDescription className="text-xs text-neutral-500">
                        Add any additional information that may help your team
                        understand this task.
                      </FieldDescription>

                      <FieldError errors={[fieldState.error]} />
                    </div>
                  </Field>
                )}
              />

              {/* Task metadata */}
              <div className="grid gap-5 lg:grid-cols-2">
                {/* Due Date */}
                <Controller
                  name="dueDate"
                  control={form.control}
                  render={({ field, fieldState }) => {
                    const selectedDate =
                      field.value instanceof Date
                        ? field.value
                        : undefined;

                    return (
                      <Field data-invalid={!!fieldState.error}>
                        <div className="space-y-1.5">
                          <FieldLabel
                            htmlFor="due-date"
                            className="text-sm font-medium text-neutral-800"
                          >
                            Due date
                          </FieldLabel>

                          <DatePicker
                            value={selectedDate}
                            onChange={field.onChange}
                            disabled={isPending}
                            error={!!fieldState.error}
                            placeholder="Select a due date"
                          />

                          <FieldDescription className="text-xs text-neutral-500">
                            Set when this task should be completed.
                          </FieldDescription>

                          <FieldError errors={[fieldState.error]} />
                        </div>
                      </Field>
                    );
                  }}
                />

                {/* Status */}
                <Controller
                  name="status"
                  control={form.control}
                  render={({ field, fieldState }) => {
                    const selectedStatus =
                      typeof field.value === "string"
                        ? statusOptions.find(
                          (status) => status.value === field.value
                        )
                        : undefined;

                    const selectedStatusValue =
                      typeof field.value === "string"
                        ? field.value
                        : "";

                    return (
                      <Field data-invalid={!!fieldState.error}>
                        <div className="space-y-1.5">
                          <FieldLabel
                            htmlFor="task-status"
                            className="text-sm font-medium text-neutral-800"
                          >
                            Status
                          </FieldLabel>

                          <Select
                            value={selectedStatusValue}
                            onValueChange={(value) =>
                              field.onChange(value ?? "")
                            }
                            disabled={isPending}
                          >
                            <SelectTrigger
                              id="task-status"
                              aria-invalid={!!fieldState.error}
                              className={cn(
                                "h-11 w-full rounded-lg border-neutral-200 bg-white px-3.5 shadow-sm transition-all",
                                "hover:border-neutral-300 hover:bg-neutral-50",
                                "focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200",
                                fieldState.error &&
                                "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                              )}
                            >
                              {selectedStatus ? (
                                <span className="truncate">
                                  {selectedStatus.label}
                                </span>
                              ) : (
                                <SelectValue placeholder="Select status" />
                              )}
                            </SelectTrigger>

                            <SelectContent>
                              {statusOptions.map((status) => (
                                <SelectItem
                                  key={status.value}
                                  value={status.value}
                                >
                                  {status.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          <FieldDescription className="text-xs text-neutral-500">
                            Choose the current status of this task.
                          </FieldDescription>

                          <FieldError errors={[fieldState.error]} />
                        </div>
                      </Field>
                    );
                  }}
                />
              </div>
            </section>

            {/* Assignment */}
            <section className="space-y-5 border-t border-neutral-200 pt-7">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-neutral-900">
                  Assignment
                </h2>

                <p className="text-xs text-neutral-500">
                  Choose the project and team member responsible for this
                  task.
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {/* Assignee */}
                <Controller
                  name="assigneeId"
                  control={form.control}
                  render={({ field, fieldState }) => {
                    const selectedMember =
                      typeof field.value === "string"
                        ? memberOptions.find(
                          (member) => member.id === field.value
                        )
                        : undefined;

                    const selectedMemberValue =
                      typeof field.value === "string"
                        ? field.value
                        : "";

                    return (
                      <Field data-invalid={!!fieldState.error}>
                        <div className="space-y-1.5">
                          <FieldLabel
                            htmlFor="task-assignee"
                            className="text-sm font-medium text-neutral-800"
                          >
                            Assignee
                          </FieldLabel>

                          <Select
                            value={selectedMemberValue}
                            onValueChange={(value) =>
                              field.onChange(value ?? "")
                            }
                            disabled={isPending}
                          >
                            <SelectTrigger
                              id="task-assignee"
                              aria-invalid={!!fieldState.error}
                              className={cn(
                                "h-11 w-full rounded-lg border-neutral-200 bg-white px-3.5 shadow-sm transition-all",
                                "hover:border-neutral-300 hover:bg-neutral-50",
                                "focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200",
                                fieldState.error &&
                                "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                              )}
                            >
                              {selectedMember ? (
                                <div className="flex min-w-0 items-center gap-2">
                                  <MemberAvatar
                                    className="size-6 shrink-0"
                                    name={selectedMember.name}
                                  />

                                  <span className="truncate text-sm font-medium text-neutral-900">
                                    {selectedMember.name}
                                  </span>
                                </div>
                              ) : (
                                <SelectValue placeholder="Select assignee" />
                              )}
                            </SelectTrigger>

                            <SelectContent>
                              {memberOptions.map((member) => (
                                <SelectItem
                                  key={member.id}
                                  value={member.id}
                                >
                                  <div className="flex min-w-0 items-center gap-2">
                                    <MemberAvatar
                                      className="size-6 shrink-0"
                                      name={member.name}
                                    />

                                    <span className="truncate">
                                      {member.name}
                                    </span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          <FieldDescription className="text-xs text-neutral-500">
                            Select the team member responsible for this task.
                          </FieldDescription>

                          <FieldError errors={[fieldState.error]} />
                        </div>
                      </Field>
                    );
                  }}
                />

                {/* Project */}
                <Controller
                  name="projectId"
                  control={form.control}
                  render={({ field, fieldState }) => {
                    const selectedProject =
                      typeof field.value === "string"
                        ? projectOptions.find(
                          (project) => project.id === field.value
                        )
                        : undefined;

                    const selectedProjectValue =
                      typeof field.value === "string"
                        ? field.value
                        : "";

                    return (
                      <Field data-invalid={!!fieldState.error}>
                        <div className="space-y-1.5">
                          <FieldLabel
                            htmlFor="task-project"
                            className="text-sm font-medium text-neutral-800"
                          >
                            Project
                          </FieldLabel>

                          <Select
                            value={selectedProjectValue}
                            onValueChange={(value) =>
                              field.onChange(value ?? "")
                            }
                            disabled={isPending}
                          >
                            <SelectTrigger
                              id="task-project"
                              aria-invalid={!!fieldState.error}
                              className={cn(
                                "h-11 w-full rounded-lg border-neutral-200 bg-white px-3.5 shadow-sm transition-all",
                                "hover:border-neutral-300 hover:bg-neutral-50",
                                "focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200",
                                fieldState.error &&
                                "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                              )}
                            >
                              {selectedProject ? (
                                <div className="flex min-w-0 items-center gap-2">
                                  <ProjectAvatar
                                    className="size-6 shrink-0"
                                    name={selectedProject.name}
                                    image={selectedProject.imageUrl}
                                  />

                                  <span className="truncate text-sm font-medium text-neutral-900">
                                    {selectedProject.name}
                                  </span>
                                </div>
                              ) : (
                                <SelectValue placeholder="Select project" />
                              )}
                            </SelectTrigger>

                            <SelectContent>
                              {projectOptions.map((project) => (
                                <SelectItem
                                  key={project.id}
                                  value={project.id}
                                >
                                  <div className="flex min-w-0 items-center gap-2">
                                    <ProjectAvatar
                                      className="size-6 shrink-0"
                                      name={project.name}
                                      image={project.imageUrl}
                                    />

                                    <span className="truncate">
                                      {project.name}
                                    </span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          <FieldDescription className="text-xs text-neutral-500">
                            Select the project this task belongs to.
                          </FieldDescription>

                          <FieldError errors={[fieldState.error]} />
                        </div>
                      </Field>
                    );
                  }}
                />
              </div>
            </section>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-end">
              {onCancel && (
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={onCancel}
                  disabled={isPending}
                  className="h-10 w-full rounded-lg text-neutral-600 sm:w-auto"
                >
                  Cancel
                </Button>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="h-10 w-full rounded-lg px-6 sm:w-auto"
              >
                {isPending ? (
                  <>
                    <Loader className="mr-2 size-4 animate-spin" />
                    Creating Task...
                  </>
                ) : (
                  "Create Task"
                )}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};