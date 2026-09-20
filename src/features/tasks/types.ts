import { Models } from "node-appwrite";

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

  assignee: {
    name: string;
  };

  project: {
    name: string;
    imageUrl: string;
  };

  assigneeId: string;
  projectId: string;
  position: number;
  dueDate: string;
};
