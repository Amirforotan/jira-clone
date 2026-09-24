"use client";

import { Folder, ListChecksIcon, User2Icon } from "lucide-react";

import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useGetMembers } from "@/features/members/api/use-get-members";
import { useGetProjects } from "@/features/projects/api/use-get-projects";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { TaskStatus } from "../types";
import { useTaskFilters } from "../hooks/use-task-filters";
import { DatePicker } from "@/components/date-picker";

interface DataFiltersProps {
  hideProjectFilter?: boolean;
}

const statusOptions = [
  {
    value: TaskStatus.BACKLOG,
    label: "Backlog",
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
    value: TaskStatus.TODO,
    label: "Todo",
  },
  {
    value: TaskStatus.DONE,
    label: "Done",
  },
];

export const DataFilters = ({
  hideProjectFilter,
}: DataFiltersProps) => {
  const workspaceId = useWorkspaceId();

  const {
    data: projects,
    isLoading: isLoadingProjects
  } = useGetProjects({ workspaceId, });

  const {
    data: members,
    isLoading: isLoadingMembers
  } = useGetMembers({ workspaceId });

  const isLoading = isLoadingProjects || isLoadingMembers;

  const projectOptions = projects?.rows.map((project) => ({
    value: project.$id,
    label: project.name,
  })) ?? [];

  const memberOptions = members?.rows.map((member) => ({
    value: member.$id,
    label: member.name,
  })) ?? [];

  const [{
    status,
    assigneeId,
    projectId,
    dueDate
  }, setFilters] = useTaskFilters();


  const onStatusChange = (value: string | null) => {
    setFilters({
      status:
        value === null || value === "all"
          ? null
          : (value as TaskStatus),
    });
  };

  const onAssigneeChange = (value: string | null) => {
    setFilters({
      assigneeId:
        value === null || value === "all"
          ? null
          : (value as string),
    });
  };

  const onProjectChange = (value: string | null) => {
    setFilters({
      projectId:
        value === null || value === "all"
          ? null
          : (value as string),
    });
  };

  if (isLoading) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2 lg:flex-row">

      {/* Status */}
      <Select
        value={status ?? "all"}
        onValueChange={onStatusChange}
      >
        <SelectTrigger className="w-45">
          <div className="flex items-center gap-2">
            <ListChecksIcon className="size-4 shrink-0" />
            <SelectValue>
              {status === null
                ? "All Status"
                : statusOptions.find((item) => item.value === status)?.label}
            </SelectValue>
          </div>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            All Statuses
          </SelectItem>

          <SelectSeparator />

          <SelectGroup>
            {statusOptions.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>

        </SelectContent>
      </Select>

      {/* Assignee */}
      <Select
        value={assigneeId ?? "all"}
        onValueChange={onAssigneeChange}
      >
        <SelectTrigger className="w-45">
          <div className="flex min-w-0 items-center gap-2">
            <User2Icon className="size-4 shrink-0" />
            <SelectValue className="min-w-0 truncate">
              {assigneeId === null
                ? "All Assignees"
                : memberOptions.find((item) => item.value === assigneeId)?.label}
            </SelectValue>
          </div>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            All Assignees
          </SelectItem>

          <SelectSeparator />

          <SelectGroup>
            {memberOptions?.map((member) => (
              <SelectItem
                key={member.value}
                value={member.value}
                className="min-w-0"
              >
                <span className="block min-w-0 truncate">
                  {member.label}
                </span>
              </SelectItem>
            ))}
          </SelectGroup>

        </SelectContent>
      </Select>

      {/* Project Id */}
      {!hideProjectFilter && (
        <Select
          value={projectId ?? "all"}
          onValueChange={onProjectChange}
        >
          <SelectTrigger className="w-45">
            <div className="flex min-w-0 items-center gap-2">
              <Folder className="size-4 shrink-0" />
              <SelectValue className="min-w-0 truncate">
                {projectId === null
                  ? "All Projects"
                  : projectOptions.find((item) => item.value === projectId)?.label}
              </SelectValue>
            </div>
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Projects
            </SelectItem>

            <SelectSeparator />

            <SelectGroup>
              {projectOptions?.map((project) => (
                <SelectItem
                  key={project.value}
                  value={project.value}
                  className="min-w-0"
                >
                  <span className="block min-w-0 truncate">
                    {project.label}
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>

          </SelectContent>
        </Select>
      )}

      {/* Due Date */}
      <DatePicker
        placeholder="Due Date"
        className="w-full lg:w-auto"
        value={dueDate ? new Date(dueDate) : undefined}
        onChange={(date) => {
          setFilters({ dueDate: date ? date.toISOString() : null })
        }}
      />
    </div>
  );
};
