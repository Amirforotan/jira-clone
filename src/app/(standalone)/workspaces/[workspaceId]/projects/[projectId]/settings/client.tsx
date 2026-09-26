"use client";

import { useGetProject } from "@/features/projects/api/use-get-project";
import { useProjectId } from "@/features/projects/hooks/use-project-id";
import { EditProjectForm } from "@/features/projects/components/edit-project-form";

import { PageLoader } from "@/components/page-loader";
import { PageError } from "@/components/page-error";

export const ProjectIdSettingsClient = () => {
  const projectId = useProjectId();
  const { data: project, isLoading, isError } = useGetProject({ projectId });

  if (isLoading) {
    return <PageLoader />
  }

  if (isError || !project) {
    return <PageError message="We couldn’t load the project settings. Please try again." />
  }

  return (
    <div className="w-full lg:max-w-xl">
      <EditProjectForm
        initialValues={{
          $id: project.$id,
          name: project.name,
          imageUrl: project.imageUrl,
        }}
      />
    </div>
  )
}