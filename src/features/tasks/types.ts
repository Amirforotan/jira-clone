import { Models } from "node-appwrite";
import { Project } from "../projects/types";

export enum TaskStatus {
  BACKLOG = "BACKLOG",
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  IN_REVIEW = "IN_REVIEW",
  DONE = "DONE",
};

export type Task = Models.Row & {
  name: string;
  status: TaskStatus;

  description: string;

  assignee: {
    name: string;
  };

  project: Project;

  workspaceId: string;
  assigneeId: string;
  projectId: string;
  position: number;
  dueDate: string;
};
