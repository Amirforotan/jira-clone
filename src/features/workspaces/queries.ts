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
import { MemberRole } from "../members/types/types";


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

    const isOwner = workspace.userId === user.$id;

    /*
     * Only admins should receive the invite code.
     *
     * This prevents the read-only/member UI from
     * receiving invite information unnecessarily.
     */
    const isAdmin = member.role === MemberRole.ADMIN;

    return {
      $id: workspace.$id,
      name: workspace.name,
      userId: workspace.userId,
      imageUrl: workspace.imageUrl ?? "",
      role: member.role,
      isOwner,
      isAdmin,
      /*
       * Invite code is intentionally only exposed
       * to admins.
       */
      inviteCode: isAdmin
        ? workspace.inviteCode
        : undefined,
    };
  } catch {
    return null;
  }
};

interface GetWorkspaceInfoProps {
  workspaceId: string;
  inviteCode: string;
};

export const getWorkspaceInfo = async ({
  workspaceId,
  inviteCode,
}: GetWorkspaceInfoProps) => {
  try {
    const { tablesDB, account } = await createSessionClient();
    const user = await account.get();

    const workspace = await tablesDB.getRow<Workspace>({
      databaseId: DATABASE_ID,
      tableId: WORKSPACES_ID,
      rowId: workspaceId,
    });

    if (workspace.inviteCode !== inviteCode) {
      return {
        status: "invalid-invite" as const,
      };
    }

    const [members, currentMember] = await Promise.all([
      tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
        ],
      }),

      getMember({
        tablesDB,
        userId: user.$id,
        workspaceId,
      }),
    ]);

    return {
      status: "success" as const,
      data: {
        $id: workspace.$id,
        name: workspace.name,
        imageUrl: workspace.imageUrl ?? null,
        memberCount: members.total,
        isMember: Boolean(currentMember),
      },
    };
  } catch {
    return {
      status: "not-found" as const,
    };
  }
};