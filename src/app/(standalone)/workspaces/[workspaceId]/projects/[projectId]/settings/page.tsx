import { redirect } from "next/navigation";

import { getCurrent } from "@/features/auth/queries";
import { getProject } from "@/features/projects/queries";
import { EditProjectForm } from "@/features/projects/components/edit-project-form";

interface ProjectIdSettingsPageProps {
  params: Promise<{
    projectId: string;
  }>;
};

const ProjectIdSettingsPage = async ({
  params,
}: ProjectIdSettingsPageProps) => {
  const user = await getCurrent();
  if (!user) redirect("/sign-in");

  const { projectId } = await params;

  const project = await getProject({
    projectId,
  });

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
  );
}

export default ProjectIdSettingsPage;