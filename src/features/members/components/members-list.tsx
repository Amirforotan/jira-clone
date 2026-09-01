"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeftIcon,
  LoaderIcon,
  SearchIcon,
  UsersIcon,
} from "lucide-react";

import { useConfirm } from "@/hooks/use-confirm";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { MemberRole } from "@/features/members/types/types";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useGetMembers } from "@/features/members/api/use-get-members";
import { useDeleteMember } from "@/features/members/api/use-delete-member";
import { useUpdateMember } from "@/features/members/api/use-update-member";

import { MemberRow } from "./member-row";

export const MembersList = () => {
  const workspaceId = useWorkspaceId();

  const [search, setSearch] = useState("");

  const [ConfirmDialog, confirm] = useConfirm(
    "Remove Member",
    "This member will be permanently removed from the workspace.",
    "destructive"
  );

  const { data, isLoading } = useGetMembers({ workspaceId });

  const { mutate: deleteMember, isPending: isDeletingMember } =
    useDeleteMember();

  const { mutate: updateMember, isPending: isUpdatingMember } =
    useUpdateMember();

  const members = data?.rows ?? [];

  const currentUser = data?.currentUser;

  const currentUserIsOwner =
    currentUser?.isOwner ?? false;

  const currentUserIsAdmin =
    currentUser?.role === MemberRole.ADMIN;
    
  const canManageMember = (
    member: typeof members[number]
  ) => {
    if (!currentUser) {
      return false;
    }

    if (member.isOwner) {
      return false;
    }

    if (currentUserIsOwner) {
      return true;
    }

    if (
      currentUserIsAdmin &&
      member.role === MemberRole.MEMBER
    ) {
      return true;
    }

    return false;
  };

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return members;
    }

    return members.filter(
      (member) =>
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query)
    );
  }, [members, search]);

  const handleUpdateMember = (
    memberId: string,
    role: MemberRole
  ) => {
    updateMember({
      json: { role },
      param: { memberId },
    });
  };

  const handleDeleteMember = async (memberId: string) => {
    const ok = await confirm();

    if (!ok) {
      return;
    }

    deleteMember(
      { param: { memberId } },
      {
        onSuccess: () => {
          window.location.reload();
        },
      }
    );
  };

  return (
    <Card className="flex h-full min-h-0 w-full flex-col border-none shadow-none">
      {ConfirmDialog}

      <CardHeader className="space-y-5 p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <Link href={`/workspaces/${workspaceId}`}>
            <Button
              variant="secondary"
              size="sm"
              className="flex items-center gap-2"
            >
              <ArrowLeftIcon className="size-4 shrink-0" />
              <span>Back</span>
            </Button>
          </Link>

          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2 text-xl">
              <UsersIcon className="size-5" />
              Members
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage workspace members and their roles.
            </p>
          </div>
        </div>

        <Separator />

        {members.length > 0 && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <UsersIcon className="size-4" />

              <span>
                <span className="font-semibold text-foreground">
                  {members.length}
                </span>{" "}
                {members.length === 1
                  ? "member"
                  : "members"}
              </span>
            </div>

            <div className="relative w-full sm:w-72">
              <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search members..."
                className="pl-9"
              />
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="min-h-0 flex-1 px-5 pb-5 sm:px-7 sm:pb-7">
        {isLoading ? (
          <div className="flex min-h-52 items-center justify-center">
            <LoaderIcon className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : members.length === 0 ? (
          <EmptyMembers />
        ) : filteredMembers.length === 0 ? (
          <NoSearchResults />
        ) : (
          <div className="overflow-hidden rounded-xl border bg-background">
            {filteredMembers.map((member, index) => (
              <div key={member.$id}>
                <MemberRow
                  id={member.$id}
                  name={member.name}
                  email={member.email}
                  role={member.role}
                  isOwner={member.isOwner}
                  canManage={canManageMember(member)}
                  isUpdating={isUpdatingMember}
                  isDeleting={isDeletingMember}
                  onRoleChange={handleUpdateMember}
                  onRemove={handleDeleteMember}
                />

                {index !== filteredMembers.length - 1 && (
                  <Separator />
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const EmptyMembers = () => {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed px-6 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
        <UsersIcon className="size-6 text-muted-foreground" />
      </div>

      <h3 className="text-sm font-semibold">
        No members yet
      </h3>

      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        There are currently no members in this workspace.
      </p>
    </div>
  );
};

const NoSearchResults = () => {
  return (
    <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed px-6 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
        <SearchIcon className="size-5 text-muted-foreground" />
      </div>

      <h3 className="text-sm font-semibold">
        No members found
      </h3>

      <p className="mt-1 text-sm text-muted-foreground">
        Try searching with another name or email.
      </p>
    </div>
  );
};