"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  Loader,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { useWorkspaceId } from "../hooks/use-workspace-id";
import { useInviteCode } from "../hooks/use-invite-code";
import { useJoinWorkspace } from "../api/use-join-workspace";
import { InvalidInvite } from "./invalid-invite";
import { AlreadyMember } from "./already-member";

interface JoinWorkspaceProps {
  initialValues?: {
    $id: string;
    name: string;
    imageUrl: string | null;
    memberCount: number;
    isMember: boolean;
  };

  invalidInvite?: boolean;
}

const getWorkspaceInitials = (name: string) => {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return initials || "WS";
};

export const JoinWorkspaceForm = ({
  initialValues,
  invalidInvite = false,
}: JoinWorkspaceProps) => {
  const router = useRouter();

  const workspaceId = useWorkspaceId();
  const inviteCode = useInviteCode();

  const { mutate, isPending } = useJoinWorkspace();

  const workspace = initialValues;

  const onSubmit = () => {
    if (!workspace || workspace.isMember) {
      return;
    }

    mutate(
      {
        param: {
          workspaceId,
        },
        json: {
          code: inviteCode,
        },
      },
      {
        onSuccess: ({ data }) => {
          router.push(`/workspaces/${data.$id}`);
        },
      }
    );
  };

  /*
   * Invalid invitation
   */
  if (invalidInvite || !workspace) {
    return (
      <InvalidInvite />
    );
  }

  /*
   * Already a member
   */
  if (workspace.isMember) {
    return (
      <AlreadyMember
        workspace={workspace}
        onOpenWorkspace={() => {
          router.push(`/workspaces/${workspace.$id}`)
        }}
      />
    );
  }

  return (
    <Card className="w-full overflow-hidden border shadow-sm">
      <CardHeader className="px-6 pb-5 pt-8 text-center sm:px-10 sm:pt-10">
        <Badge
          variant="secondary"
          className="mx-auto mb-5 w-fit rounded-full px-3 py-1"
        >
          Workspace invitation
        </Badge>

        <Avatar className="mx-auto mb-5 size-20 rounded-2xl border shadow-sm">
          <AvatarImage
            src={workspace.imageUrl ?? undefined}
            alt={workspace.name}
          />

          <AvatarFallback className="rounded-2xl text-xl font-semibold">
            {getWorkspaceInitials(workspace.name)}
          </AvatarFallback>
        </Avatar>

        <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
          Join {workspace.name}
        </CardTitle>

        <CardDescription className="mx-auto mt-3 max-w-md text-sm leading-6">
          You&apos;ve been invited to join this workspace and
          collaborate with your team.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pb-8 sm:px-10 sm:pb-10">
        <div className="rounded-2xl border bg-muted/30 p-4 sm:p-5">
          <div className="flex items-center gap-4">
            <Avatar className="size-12 shrink-0 rounded-xl">
              <AvatarImage
                src={workspace.imageUrl ?? undefined}
                alt={workspace.name}
              />

              <AvatarFallback className="rounded-xl font-semibold">
                {getWorkspaceInitials(workspace.name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">
                {workspace.name}
              </p>

              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4 shrink-0" />

                <span>
                  {workspace.memberCount}{" "}
                  {workspace.memberCount === 1
                    ? "member"
                    : "members"}
                </span>
              </div>
            </div>
          </div>

          <Separator className="my-5" />

          <div className="flex items-start gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-background">
              <Check className="size-4" />
            </div>

            <div>
              <p className="text-sm font-medium">
                You&apos;ll join as a member
              </p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                You&apos;ll be able to collaborate with other
                members and access this workspace.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
            disabled={isPending}
          >
            <Link href="/">
              <span>Cancel</span>
            </Link>
          </Button>

          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={onSubmit}
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader className="size-4 animate-spin" />
                Joining...
              </>
            ) : (
              <>
                Join Workspace
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          You can leave this workspace at any time.
        </p>
      </CardContent>
    </Card>
  );
};