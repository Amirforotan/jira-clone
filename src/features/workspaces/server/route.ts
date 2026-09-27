import z from "zod";
import { Hono } from "hono";
import { ID, Query } from "node-appwrite";
import { zValidator } from "@hono/zod-validator";
import { endOfMonth, startOfMonth, subMonths } from "date-fns";

import { TaskStatus } from "@/features/tasks/types";
import { MemberRole } from "@/features/members/types/types";
import { getMember } from "@/features/members/utils";

import { generateIviteCode } from "@/lib/utils";
import { sessionMiddleware } from "@/lib/session-middleware";
import {
  DATABASE_ID,
  IMAGES_BUCKET_ID,
  WORKSPACES_ID,
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
  MEMBERS_ID,
  TASKS_ID,
} from "@/config";

import { createWorkspaceSchema, editWorkspaceSchema, } from "../schemas";
import { Workspace } from "../types";

const getFileIdFromUrl = (
  url: string | undefined | null
) => {
  if (!url) {
    return null;
  }

  const match = url.match(/\/files\/([^/]+)\/view/);

  return match?.[1] ?? null;
};

const app = new Hono()
  .get(
    "/",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");

      const members = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        queries: [
          Query.equal("userId", user.$id),
        ],
      });

      if (members.total === 0) {
        return c.json({
          data: {
            rows: [],
            total: 0,
          },
        });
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

      return c.json({ data: workspaces, });
    }
  )

  .get(
    "/:workspaceId",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");
      const { workspaceId } = c.req.param();

      const member = await getMember({
        tablesDB,
        workspaceId,
        userId: user.$id,
      });

      if (!member) {
        return c.json(
          {
            error: "You don't have access to this workspace"
          },
          403
        );
      }

      const workspace = await tablesDB.getRow<Workspace>({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      const isOwner = workspace.userId === user.$id;
      const isAdmin = member.role === MemberRole.ADMIN;

      return c.json({
        data: {
          $id: workspace.$id,
          name: workspace.name,
          imageUrl: workspace.imageUrl ?? "",
          role: member.role,
          isOwner,
          isAdmin,
          inviteCode: isAdmin
            ? workspace.inviteCode ?? ""
            : undefined
        },
      });
    }
  )

  .get(
    "/:workspaceId/info/:inviteCode",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");

      const { workspaceId, inviteCode } = c.req.param();

      const workspace = await tablesDB.getRow<Workspace>({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      if (workspace.inviteCode !== inviteCode) {
        return c.json(
          {
            error: "Invalid invite code",
          },
          400
        );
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

      return c.json({
        data: {
          $id: workspace.$id,
          name: workspace.name,
          imageUrl: workspace.imageUrl ?? null,
          memberCount: members.total,
          isMember: Boolean(currentMember),
        },
      });
    }
  )

  .post(
    "/",
    zValidator("form", createWorkspaceSchema),
    sessionMiddleware,
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const storage = c.get("storage");
      const user = c.get("user");

      const { name, image } = c.req.valid("form");

      let uploadedImageUrl: string | undefined;

      if (image instanceof File) {
        const file = await storage.createFile({
          bucketId: IMAGES_BUCKET_ID,
          fileId: ID.unique(),
          file: image,
        });

        uploadedImageUrl =
          `${APPWRITE_ENDPOINT}/storage/buckets/${IMAGES_BUCKET_ID}/files/${file.$id}/view?project=${APPWRITE_PROJECT_ID}`;
      }

      const workspace = await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: ID.unique(),
        data: {
          name,
          userId: user.$id,
          imageUrl: uploadedImageUrl,
          inviteCode: generateIviteCode(6),
        },
      });

      await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        rowId: ID.unique(),
        data: {
          userId: user.$id,
          workspaceId: workspace.$id,
          role: MemberRole.ADMIN,
        },
      });

      return c.json({ data: workspace, });
    }
  )

  .patch(
    "/:workspaceId",
    sessionMiddleware,
    zValidator("form", editWorkspaceSchema),
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const storage = c.get("storage");
      const user = c.get("user");

      const { workspaceId } = c.req.param();

      const { name, image } = c.req.valid("form");

      const member = await getMember({
        tablesDB,
        workspaceId,
        userId: user.$id,
      });

      if (!member || member.role !== MemberRole.ADMIN) {
        return c.json(
          {
            error: "Unauthorized",
          },
          401
        );
      }

      /*
       * Get current workspace
       */
      const currentWorkspace = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      const oldImageUrl = currentWorkspace.imageUrl;

      let imageUrl = oldImageUrl;

      /*
       * New image uploaded
       */
      if (image instanceof File) {
        const file = await storage.createFile({
          bucketId: IMAGES_BUCKET_ID,
          fileId: ID.unique(),
          file: image,
        });

        imageUrl =
          `${APPWRITE_ENDPOINT}/storage/buckets/${IMAGES_BUCKET_ID}/files/${file.$id}/view?project=${APPWRITE_PROJECT_ID}`;
      }

      /*
       * Image removed
       */
      if (image === "") {
        imageUrl = "";
      }

      /*
       * Update workspace
       */
      const workspace = await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
        data: {
          name: name ?? currentWorkspace.name,
          imageUrl: imageUrl ?? "",
        },
      });

      /*
       * Delete old image from Storage
       *
       * Only when the image was:
       * - replaced
       * - removed
       */
      const shouldDeleteOldImage =
        image instanceof File || image === "";

      if (shouldDeleteOldImage && oldImageUrl) {
        const oldFileId = getFileIdFromUrl(oldImageUrl);

        if (oldFileId) {
          try {
            await storage.deleteFile({
              bucketId: IMAGES_BUCKET_ID,
              fileId: oldFileId,
            });
          } catch (error) {
            console.error(
              "Failed to delete old workspace image:",
              error
            );
          }
        }
      }

      return c.json({
        data: workspace,
      });
    }
  )

  .delete(
    "/:workspaceId",
    sessionMiddleware,
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const storage = c.get("storage");
      const user = c.get("user");

      const { workspaceId } = c.req.param();

      /*
       * Get workspace
       */
      const workspace = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      /*
       * Only workspace owner can delete the workspace
       */
      if (workspace.userId !== user.$id) {
        return c.json(
          {
            error: "Only the workspace owner can delete this workspace"
          },
          401
        )
      }

      /*
       * Delete workspace image from Storage
       */
      const imageFileId = getFileIdFromUrl(workspace.imageUrl);

      if (imageFileId) {
        try {
          await storage.deleteFile({
            bucketId: IMAGES_BUCKET_ID,
            fileId: imageFileId,
          });
        } catch (error) {
          console.error(
            "Failed to delete workspace image:",
            error
          );
        }
      }

      /*
       * Get all members of this workspace
       */
      const workspaceMembers = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
        ],
      });


      /*
       * Delete all members of this workspace
       */
      for (const workspaceMember of workspaceMembers.rows) {
        await tablesDB.deleteRow({
          databaseId: DATABASE_ID,
          tableId: MEMBERS_ID,
          rowId: workspaceMember.$id
        })
      }

      /*
       * Delete workspace from TablesDB
       */
      await tablesDB.deleteRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      return c.json({ data: { $id: workspaceId } });
    }
  )

  .post(
    "/:workspaceId/reset-invite-code",
    sessionMiddleware,
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const user = c.get("user");

      const { workspaceId } = c.req.param();

      /*
       * Check if current user is an ADMIN of the workspace
       */
      const member = await getMember({
        tablesDB,
        workspaceId,
        userId: user.$id,
      });

      if (!member || member.role !== MemberRole.ADMIN) {
        return c.json({ error: "Unauthorized" }, 401);
      }

      /*
       * Update workspace from TablesDB
       */
      const workspace = await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
        data: {
          inviteCode: generateIviteCode(6),
        },
      });

      return c.json({ data: workspace });
    }
  )

  .post(
    "/:workspaceId/join",
    sessionMiddleware,
    zValidator("json", z.object({ code: z.string().min(1) })),

    async (c) => {
      const { workspaceId } = c.req.param();
      const { code } = c.req.valid("json");

      const tablesDB = c.get("tablesDB");
      const user = c.get("user");

      const member = await getMember({
        tablesDB,
        workspaceId,
        userId: user.$id,
      });

      if (member) {
        return c.json({ error: "You are already a member of this workspace!" }, 400);
      }

      const workspace = await tablesDB.getRow<Workspace>({
        databaseId: DATABASE_ID,
        tableId: WORKSPACES_ID,
        rowId: workspaceId,
      });

      if (workspace.inviteCode !== code) {
        return c.json({ error: "Invalid invite code" }, 400);
      }

      await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: MEMBERS_ID,
        rowId: ID.unique(),
        data: {
          workspaceId,
          userId: user.$id,
          role: MemberRole.MEMBER,
        },
      });

      return c.json({ data: workspace });
    },
  )

  .get(
    "/:workspaceId/analytics",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");
      const { workspaceId } = c.req.param();

      const member = await getMember({
        tablesDB,
        workspaceId,
        userId: user.$id,
      });

      if (!member) {
        return c.json(
          {
            error: "Unauthorized"
          },
          401
        )
      }

      const now = new Date();
      const thisMonthStart = startOfMonth(now);
      const thisMonthEnd = endOfMonth(now);
      const lastMonthStart = startOfMonth(subMonths(now, 1));
      const lastMonthEnd = endOfMonth(subMonths(now, 1));

      const thisMonthTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
        ],
      });

      const taskCount = thisMonthTasks.total;
      const taskDifference = taskCount - lastMonthTasks.total;

      const thisMonthAssignedTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.equal("assigneeId", member.$id),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthAssignedTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.equal("assigneeId", member.$id),
          Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
        ],
      });

      const assignedTaskCount = thisMonthAssignedTasks.total;
      const assignedTaskDifference =
        assignedTaskCount - lastMonthAssignedTasks.total;


      const thisMonthIncompleteTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.notEqual("status", TaskStatus.DONE),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthIncompleteTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.notEqual("status", TaskStatus.DONE),
          Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
        ],
      });

      const incompleteTaskCount = thisMonthIncompleteTasks.total;
      const incompleteTaskDifference =
        incompleteTaskCount - lastMonthIncompleteTasks.total;


      const thisMonthCompletedTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.equal("status", TaskStatus.DONE),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthCompletedTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.equal("status", TaskStatus.DONE),
          Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
        ],
      });

      const completedTaskCount = thisMonthCompletedTasks.total;
      const completedTaskDifference =
        completedTaskCount - lastMonthCompletedTasks.total;


      const thisMonthOverdueTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.notEqual("status", TaskStatus.DONE),
          Query.lessThan("dueDate", now.toISOString()),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthOverdueTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.notEqual("status", TaskStatus.DONE),
          Query.lessThan("dueDate", now.toISOString()),
          Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
        ],
      });

      const overdueTaskCount = thisMonthOverdueTasks.total;
      const overdueTaskDifference =
        overdueTaskCount - lastMonthOverdueTasks.total;


      return c.json({
        data: {
          taskCount,
          taskDifference,

          assignedTaskCount,
          assignedTaskDifference,

          completedTaskCount,
          completedTaskDifference,

          incompleteTaskCount,
          incompleteTaskDifference,

          overdueTaskCount,
          overdueTaskDifference,
        },
      });
    }
  )

export default app;