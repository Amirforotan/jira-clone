"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

import { ProjectAvatar } from "@/features/projects/components/project-avatar";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useGetProjects } from "@/features/projects/api/use-get-projects";
import { useCreateProjectModal } from "@/features/projects/hooks/use-create-project-modal";

export const Projects = () => {
  const projectId = null //TODO: Use the useProjectId hook

  const pathname = usePathname();
  const { open } = useCreateProjectModal();
  const workspaceId = useWorkspaceId();
  const { data } = useGetProjects({
    workspaceId,
  });

  return (
    <div className="space-y-2">
      {/* Label */}
      <div className="flex items-center justify-between px-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          Projects
        </p>

        <button
          type="button"
          onClick={open}
          aria-label="Create project"
          className="flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          <Plus className="size-3.5" />
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-1">
        {data?.rows.map((project) => {
          const href = `/workspaces/${workspaceId}/projects/${project.$id}`;
          const isActive = pathname === href;

          return (
            <Link href={href} key={project.$id}>
              <div
                className={cn(
                  "flex items-center gap-2.5 rounded-md p-2.5 text-neutral-500 transition hover:opacity-75 cursor-pointer",
                  isActive && "bg-white text-primary hover:opacity-100"
                )}
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <ProjectAvatar
                    name={project.name}
                    image={project.imageUrl}
                    className="size-6 shrink-0 rounded-lg"
                    fallbackClassName=""
                  />

                  <div className="min-w-0 flex-1 text-left">
                    <p className="truncate text-sm font-semibold">
                      {project.name}
                    </p>
                  </div>
                </div>

              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};