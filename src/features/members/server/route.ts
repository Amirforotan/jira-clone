import { z } from "zod";
import { Query } from "node-appwrite";
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";

import { createAdminClient } from "@/lib/appwrite";
import { DATABASE_ID, MEMBERS_ID, WORKSPACES_ID } from "@/config";
import { sessionMiddleware } from "@/lib/session-middleware";

import { getMember } from "../utils";
import { Member, MemberRole } from "../types/types";

const app = new Hono()
  .get(
    "/",
    sessionMiddleware,
    zValidator("query", z.object({ workspaceId: z.string() })),

    async (c) => {
      const { users } = await createAdminClient();
      const tablesDB = c.get("tablesDB");
      const user = c.get("user");
      const { workspaceId } = c.req.valid("query");

      const member = await getMember({
        tablesDB,
        workspaceId,
        userId: user.$id,
      });

      if (!member) {
        return c.json(
          {
            error: "Unauthorized",
          },
          401
        );
      }

      const workspace = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      const currentUserIsOwner =
        workspace.userId === user.$id;

      const members = await tablesDB.listRows<Member>({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
        ],
      });

      const populatedMembers = await Promise.all(
        members.rows.map(async (member) => {
          const memberUser = await users.get(
            member.userId
          );

          return {
            ...member,
            name: memberUser.name,
            email: memberUser.email,
            role: member.role as MemberRole,
            /*
             * Owner is determined by the workspace,
             * not by the member role.
             */
            isOwner:
              workspace.userId === member.userId,
          };
        })
      );

      return c.json({
        data: {
          ...members,
          rows: populatedMembers,
          /*
           * Information about the current user.
           *
           * This allows the UI to determine
           * which actions should be visible.
           */
          currentUser: {
            role: member.role as MemberRole,
            isOwner: currentUserIsOwner,
          },
        },
      });
    }
  )

  .delete(
    "/:memberId",
    sessionMiddleware,

    async (c) => {
      const { memberId } = c.req.param();
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");

      const memberToDelete = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        rowId: memberId,
      });

      const workspace = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: memberToDelete.workspaceId,
      });

      const member = await getMember({
        tablesDB,
        workspaceId: memberToDelete.workspaceId,
        userId: user.$id,
      });

      if (!member) {
        return c.json(
          { error: "Unauthorized" },
          401
        );
      }

      const isOwner =
        workspace.userId === user.$id;

      const isAdmin =
        member.role === MemberRole.ADMIN;

      if (!isOwner && !isAdmin) {
        return c.json(
          {
            error:
              "You do not have permission to remove member",
          },
          403
        );
      }

      const targetIsOwner =
        workspace.userId === memberToDelete.userId;

      const targetIsAdmin =
        memberToDelete.role === MemberRole.ADMIN;

      const targetIsCurrentUser =
        memberToDelete.userId === user.$id;

      if (isOwner && targetIsCurrentUser) {
        return c.json(
          {
            error:
              "The workspace owner cannot be removed",
          },
          403
        );
      }

      if (isAdmin && targetIsCurrentUser) {
        return c.json(
          {
            error:
              "You cannot remove yourself",
          },
          403
        );
      }

      if (!isOwner && targetIsOwner) {
        return c.json(
          {
            error:
              "The workspace owner cannot be removed",
          },
          403
        );
      }

      if (!isOwner && targetIsAdmin) {
        return c.json(
          {
            error:
              "Only the workspace owner can remove an administrator",
          },
          403
        );
      }

      const allMembersInWorkspace = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        queries: [
          Query.equal("workspaceId", memberToDelete.workspaceId),
        ],
      });

      if (allMembersInWorkspace.total === 1) {
        return c.json(
          {
            error:
              "Cannot delete the only member",
          },
          400
        );
      }

      await tablesDB.deleteRow({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        rowId: memberId,
      });

      return c.json({
        data: {
          $id: memberToDelete.$id,
        },
      });
    }
  )

  .patch(
    "/:memberId",
    sessionMiddleware,
    zValidator("json", z.object({ role: z.enum(MemberRole) })),

    async (c) => {
      const { memberId } = c.req.param();
      const { role } = c.req.valid("json")
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");

      const memberToUpdate = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        rowId: memberId,
      });

      const workspace = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: memberToUpdate.workspaceId,
      });

      const isOwner =
        workspace.userId === user.$id;

      const member = await getMember({
        tablesDB,
        workspaceId: memberToUpdate.workspaceId,
        userId: user.$id,
      });

      if (!member) {
        return c.json({ error: "Unauthorized" }, 401);
      }

      if (!isOwner) {
        return c.json({ error: "Only the workspace owner can change member roles" }, 403);
      }

      const targetIsOwner =
        workspace.userId === memberToUpdate.userId;

      const targetIsCurrentUser =
        memberToUpdate.userId === user.$id;

      if (targetIsOwner && targetIsCurrentUser) {
        return c.json({ error: "The workspace owner role cannot be changed" }, 403);
      }

      if (memberToUpdate.role === role) {
        return c.json({
          data: {
            $id: memberToUpdate.$id,
          },
        });
      }

      await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        rowId: memberId,
        data: {
          role,
        }
      });

      return c.json({ data: { $id: memberToUpdate.$id } });
    }
  );

export default app;