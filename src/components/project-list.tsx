import Link from "next/link";
import { ArrowRightIcon, FolderKanbanIcon } from "lucide-react";

import { Project } from "@/features/projects/types";
import { useCreateProjectModal } from "@/features/projects/hooks/use-create-project-modal";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { SectionHeader } from "./section-header";
import { EmptyState } from "./empty-state";

interface ProjectListProps {
  data: Project[];
  total: number;
}

const MAX_VISIBLE_PROJECTS = 5;

export const ProjectList = ({
  data,
  total,
}: ProjectListProps) => {
  const workspaceId = useWorkspaceId();
  const { open: createProject } = useCreateProjectModal();

  const visibleProjects = data.slice(
    0,
    MAX_VISIBLE_PROJECTS
  );

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="p-5">
        <SectionHeader
          title="Recent Projects"
          description="Projects in this workspace"
          count={total}
          icon={<FolderKanbanIcon className="size-4" />}
          onCreate={() => createProject()}
        />
      </div>

      <div className="border-t">
        {visibleProjects.length > 0 ? (
          <ul className="divide-y">
            {visibleProjects.map((project) => (
              <li key={project.$id}>
                <Link
                  href={`/workspaces/${workspaceId}/projects/${project.$id}`}
                  className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-muted/50"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground transition-colors group-hover:text-foreground">
                    <FolderKanbanIcon className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {project.name}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Open project
                    </p>
                  </div>

                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={<FolderKanbanIcon className="size-5" />}
            title="No projects yet"
            description="Create a project to organize your workspace."
            actionLabel="Create project"
            onAction={() => createProject()}
          />
        )}
      </div>
    </section>
  );
};