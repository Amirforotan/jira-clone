"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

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
    if (!id) return;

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
    <div className="space-y-2">
      {/* Label */}
      <div className="flex items-center justify-between px-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          Workspace
        </p>

        <button
          type="button"
          onClick={open}
          aria-label="Create workspace"
          className="flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          <Plus className="size-3.5" />
        </button>
      </div>

      {/* Workspace selector */}
      <Select
        items={items}
        onValueChange={onSelect}
        value={workspaceId ?? null}
      >
        <SelectTrigger className="h-auto w-full border-0 bg-sidebar-accent/70 px-2.5 py-2.5 shadow-none transition-colors hover:bg-sidebar-accent focus:ring-0">
          {selectedWorkspace ? (
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <WorkspaceAvatar
                name={selectedWorkspace.name}
                image={selectedWorkspace.imageUrl}
                className="size-8 shrink-0 rounded-lg"
              />

              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-semibold">
                  {selectedWorkspace.name}
                </p>

                <p className="text-[11px] text-muted-foreground">
                  Workspace
                </p>
              </div>
            </div>
          ) : (
            <span className="text-sm text-muted-foreground">
              No workspace selected
            </span>
          )}
        </SelectTrigger>

        <SelectContent className="min-w-60">
          <SelectGroup>
            <SelectLabel>
              Your workspaces
            </SelectLabel>

            {workspaces?.rows.map((workspace) => (
              <SelectItem
                key={workspace.$id}
                value={workspace.$id}
                className="cursor-pointer"
              >
                <div className="flex min-w-0 w-full items-center gap-3">
                  <WorkspaceAvatar
                    name={workspace.name}
                    image={workspace.imageUrl}
                    className="size-7 shrink-0 rounded-md"
                  />

                  <span className="min-w-0 flex-1 truncate font-medium">
                    {workspace.name}
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectGroup>

          {/* Create workspace */}
          <div className="mt-1 border-t p-1">
            <button
              type="button"
              onClick={open}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Plus className="size-4" />

              <span>Create workspace</span>
            </button>
          </div>
        </SelectContent>
      </Select>
    </div>
  );
};