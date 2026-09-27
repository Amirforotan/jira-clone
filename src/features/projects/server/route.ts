import z from "zod";
import { ID, Query } from "node-appwrite";
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { endOfMonth, startOfMonth, subMonths } from "date-fns";

import {
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
  DATABASE_ID,
  IMAGES_BUCKET_ID,
  PROJECTS_ID,
  TASKS_ID
} from "@/config";
import { sessionMiddleware } from "@/lib/session-middleware";
import { TaskStatus } from "@/features/tasks/types";
import { getMember } from "@/features/members/utils";

import { createProjectSchema, editProjectSchema } from "../schemas";

import { Project } from "../types";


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
  .post(
    "/",
    sessionMiddleware,
    zValidator("form", createProjectSchema),
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const storage = c.get("storage");
      const user = c.get("user");

      const { name, image, workspaceId } = c.req.valid("form");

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

      const project = await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: ID.unique(),
        data: {
          name,
          imageUrl: uploadedImageUrl,
          workspaceId
        },
      });

      return c.json({ data: project });
    }
  )

  .get(
    "/",
    sessionMiddleware,
    zValidator("query", z.object({ workspaceId: z.string() })),
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");

      const { workspaceId } = c.req.valid("query");

      if (!workspaceId) {
        return c.json(
          {
            error: "Missing workspaceId"
          },
          401
        );
      }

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
        );
      }

      const projects = await tablesDB.listRows<Project>({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        queries: [
          Query.equal("workspaceId", workspaceId),
          Query.orderDesc("$createdAt"),
        ],
      });

      return c.json({ data: projects })
    }
  )

  .get(
    "/:projectId",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");

      const { projectId } = c.req.param();

      const project = await tablesDB.getRow<Project>({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId
      });

      const member = await getMember({
        tablesDB,
        workspaceId: project.workspaceId,
        userId: user.$id
      });

      if (!member) {
        return c.json(
          {
            error: "You don't have access to this project"
          },
          403
        );
      }

      return c.json({
        data: {
          $id: project.$id,
          name: project.name,
          imageUrl: project.imageUrl
        }
      });
    }
  )

  .patch(
    "/:projectId",
    sessionMiddleware,
    zValidator("form", editProjectSchema),
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const storage = c.get("storage");
      const user = c.get("user");

      const { projectId } = c.req.param();

      const { name, image } = c.req.valid("form");

      const existingProject = await tablesDB.getRow<Project>({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
      });

      const member = await getMember({
        tablesDB,
        workspaceId: existingProject.workspaceId,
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

      /*
       * Get current Project
       */
      const currentProject = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
      });

      const oldImageUrl = currentProject.imageUrl;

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
       * Update Project
       */
      const project = await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
        data: {
          name: name ?? currentProject.name,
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
              "Failed to delete old project image:",
              error
            );
          }
        }
      }

      return c.json({
        data: project,
      });
    }
  )

  .delete(
    "/:projectId",
    sessionMiddleware,
    async (c) => {
      const tablesDB = c.get("tablesDB");
      const storage = c.get("storage");
      const user = c.get("user");

      const { projectId } = c.req.param();

      const existingProject = await tablesDB.getRow<Project>({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
      });

      const member = await getMember({
        tablesDB,
        workspaceId: existingProject.workspaceId,
        userId: user.$id,
      });

      if (!member) {
        return c.json(
          {
            error: "Unauthorized"
          },
          401
        );
      }

      /*
       * Get project
       */
      const project = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
      });

      /*
       * Delete project image from Storage
       */
      const imageFileId = getFileIdFromUrl(project.imageUrl);

      if (imageFileId) {
        try {
          await storage.deleteFile({
            bucketId: IMAGES_BUCKET_ID,
            fileId: imageFileId,
          });
        } catch (error) {
          console.error(
            "Failed to delete project image:",
            error
          );
        }
      }

      /*
       * Delete project from TablesDB
       */
      await tablesDB.deleteRow({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
      });

      return c.json({ data: { $id: existingProject.$id } });
    }
  )

  .get(
    "/:projectId/analytics",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user");
      const tablesDB = c.get("tablesDB");
      const { projectId } = c.req.param();

      const project = await tablesDB.getRow<Project>({
        databaseId: DATABASE_ID,
        tableId: PROJECTS_ID,
        rowId: projectId,
      });

      const member = await getMember({
        tablesDB,
        workspaceId: project.workspaceId,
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
          Query.equal("projectId", projectId),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("projectId", projectId),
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
          Query.equal("projectId", projectId),
          Query.equal("assigneeId", member.$id),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthAssignedTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("projectId", projectId),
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
          Query.equal("projectId", projectId),
          Query.notEqual("status", TaskStatus.DONE),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthIncompleteTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("projectId", projectId),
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
          Query.equal("projectId", projectId),
          Query.equal("status", TaskStatus.DONE),
          Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
          Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
        ],
      });

      const lastMonthCompletedTasks = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: TASKS_ID,
        queries: [
          Query.equal("projectId", projectId),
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
          Query.equal("projectId", projectId),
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
          Query.equal("projectId", projectId),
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
