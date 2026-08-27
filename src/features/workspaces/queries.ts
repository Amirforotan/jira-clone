"use server";

import { Query } from "node-appwrite";

import { getMember } from "@/features/members/utils";

import { createSessionClient } from "@/lib/appwrite";
import {
  DATABASE_ID,
  MEMBERS_ID,
  WORKSPACES_ID,
} from "@/config";

import { Workspace } from "./types";


export const getWorkspaces = async () => {
  try {
    const { tablesDB, account } = await createSessionClient();

    const user = await account.get();

    const members = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: MEMBERS_ID,
      queries: [
        Query.equal("userId", user.$id),
      ],
    });

    if (members.total === 0) {
      return { rows: [], total: 0 };
    }

    const workspaceIds = members.rows.map(
      (member) => member.workspaceId
    );

    const workspaces = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: WORKSPACES_ID,
      queries: [
        Query.orderDesc("$createdAt"),
        Query.contains("$id", workspaceIds),
      ],
    });

    return workspaces;
  } catch {
    return { rows: [], total: 0 };
  }
};

interface GetWorkspaceProps {
  workspaceId: string;
};

export const getWorkspace = async ({
  workspaceId,
}: GetWorkspaceProps) => {
  try {
    const { tablesDB, account } = await createSessionClient();

    const user = await account.get();

    const member = await getMember({
      tablesDB,
      userId: user.$id,
      workspaceId,
    });

    if (!member) {
      return null;
    }

    const workspace = await tablesDB.getRow<Workspace>({
      databaseId: DATABASE_ID,
      tableId: WORKSPACES_ID,
      rowId: workspaceId,
    });

    return {
      $id: workspace.$id,
      name: workspace.name,
      userId: workspace.userId,
      imageUrl: workspace.imageUrl,
      inviteCode: workspace.inviteCode,
    };
  } catch {
    return null;
  }
};

interface GetWorkspaceInfoProps {
  workspaceId: string;
};

export const getWorkspaceInfo = async ({
  workspaceId,
}: GetWorkspaceInfoProps) => {
  try {
    const { tablesDB } = await createSessionClient();

    const workspace = await tablesDB.getRow<Workspace>({
      databaseId: DATABASE_ID,
      tableId: WORKSPACES_ID,
      rowId: workspaceId,
    });

    return {
      name: workspace.name,
    };
  } catch {
    return null;
  }
};