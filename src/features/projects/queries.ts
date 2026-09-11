import { createSessionClient } from "@/lib/appwrite";

import { DATABASE_ID, PROJECTS_ID } from "@/config";
import { Project } from "./types";
import { getMember } from "@/features/members/utils";

interface GetProjectProps {
  projectId: string;
};

export const getProject = async ({ projectId }: GetProjectProps) => {
  const { tablesDB, account } = await createSessionClient();

  const user = await account.get();

  const project = await tablesDB.getRow<Project>({
    databaseId: DATABASE_ID,
    tableId: PROJECTS_ID,
    rowId: projectId,
  });

  const member = await getMember({
    tablesDB,
    userId: user.$id,
    workspaceId: project.workspaceId,
  });

  if (!member) {
    throw Error("Unauthorized");
  }

  return project;
};