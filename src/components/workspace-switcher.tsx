"use client";

import { useRouter } from "next/navigation";
import { RiAddCircleFill } from "react-icons/ri";

import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useGetWorkspaces } from "@/features/workspaces/api/use-get-workspaces";
import { WorkspaceAvatar } from "@/features/workspaces/components/workspace-avatar";
import { useCreateWorkspaceModal } from "@/features/workspaces/hooks/use-create-workspace-modal";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
} from "./ui/select";

export const WorkspaceSwitcher = () => {
  const workspaceId = useWorkspaceId();
  const router = useRouter();
  const { data: workspaces } = useGetWorkspaces();
  const { open } = useCreateWorkspaceModal();


  const onSelect = (id: string | null) => {
    router.push(`/workspaces/${id}`);
  };

  const selectedWorkspace = workspaces?.rows.find(
    (workspace) => workspace.$id === workspaceId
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

        <RiAddCircleFill onClick={open} className="size-4 cursor-pointer text-neutral-500 transition hover:opacity-75" />
      </div>

      <Select
        items={items}
        onValueChange={onSelect}
        value={workspaceId ?? null}
      >
        <SelectTrigger className="w-full bg-neutral-200 p-1 font-medium">
          {selectedWorkspace ? (
            <div className="flex min-w-0 flex-1 items-center gap-2">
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
                <div className="flex min-w-0 w-full items-center gap-3 font-medium">
                  <WorkspaceAvatar
                    name={workspace.name}
                    image={workspace.imageUrl}
                  />
                  <span className="min-w-0 flex-1 truncate">{workspace.name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};