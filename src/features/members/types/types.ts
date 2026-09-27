import { Models } from "node-appwrite";

export enum MemberRole {
  ADMIN = "ADMIN",
  MEMBER = "MEMBER"
};

export type Member = Models.Row & {
  name: string;
  workspaceId: string;
  userId: string;
  role: MemberRole;
};