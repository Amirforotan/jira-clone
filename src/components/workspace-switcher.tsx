"use client";

import { useState } from "react";
import { RiAddCircleFill } from "react-icons/ri";

import { useGetWorkspaces } from "@/features/workspaces/api/use-get-workspaces";
import { WorkspaceAvatar } from "@/features/workspaces/components/workspace-avatar";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export const WorkspaceSwitcher = () => {
  const { data: workspaces } = useGetWorkspaces();

  const [value, setValue] = useState<string | null>(null);

  const selectedWorkspace = workspaces?.rows.find(
    (workspace) => workspace.$id === value
  );

  const items =
    workspaces?.rows.map((workspace) => ({
      label: workspace.name,
      value: workspace.$id,
    })) ?? [];

  return (
    <div className="flex flex-col gap-y-2">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase text-neutral-500">
          Workspaces
        </p>

        <RiAddCircleFill className="size-4 cursor-pointer text-neutral-500 transition hover:opacity-75" />
      </div>

      <Select
        items={items}
        value={value}
        onValueChange={(newValue) => setValue(newValue)}
      >
        <SelectTrigger className="w-full bg-neutral-200 p-1 font-medium">
          {selectedWorkspace ? (
            <div className="flex items-center gap-2">
              <WorkspaceAvatar
                name={selectedWorkspace.name}
                image={selectedWorkspace.imageUrl}
                className="size-6"
              />

              <span className="truncate">
                {selectedWorkspace.name}
              </span>
            </div>
          ) : (
            "No workspace selected"
          )}
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Workspaces</SelectLabel>

            {workspaces?.rows.map((workspace) => (
              <SelectItem
                className="cursor-pointer"
                key={workspace.$id}
                value={workspace.$id}
              >
                <div className="flex justify-start items-center gap-3 font-medium">
                  <WorkspaceAvatar name={workspace.name} image={workspace.imageUrl} />
                  <span className="truncate">{workspace.name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};