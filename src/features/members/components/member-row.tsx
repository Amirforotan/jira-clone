"use client";

import {
  MoreHorizontalIcon,
  ShieldCheckIcon,
  Trash2Icon,
  UserRoundIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { MemberRole } from "@/features/members/types/types";
import { MemberAvatar } from "@/features/members/components/member-avatar";

type WorkspaceMemberRowProps = {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  isUpdating: boolean;
  isDeleting: boolean;
  onRoleChange: (
    memberId: string,
    role: MemberRole
  ) => void;
  onRemove: (memberId: string) => void;
};

export const MemberRow = ({
  id,
  name,
  email,
  role,
  isUpdating,
  isDeleting,
  onRoleChange,
  onRemove,
}: WorkspaceMemberRowProps) => {
  const isAdmin = role === MemberRole.ADMIN;

  return (
    <div className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-muted/40">
      <MemberAvatar
        className="size-11 shrink-0"
        fallbackClassName="text-sm"
        name={name}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-semibold">
            {name}
          </p>

          <Badge
            variant="outline"
            className={
              isAdmin
                ? "hidden shrink-0 gap-1 border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 hover:bg-blue-50 sm:inline-flex"
                : "hidden shrink-0 gap-1 border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:bg-muted/60 sm:inline-flex"
            }
          >
            {isAdmin ? (
              <ShieldCheckIcon className="size-3" />
            ) : (
              <UserRoundIcon className="size-3" />
            )}

            {isAdmin ? "Administrator" : "Member"}
          </Badge>
        </div>

        <div className="mt-0.5 flex min-w-0 items-center gap-2">
          <p className="min-w-0 truncate text-xs text-muted-foreground">
            {email}
          </p>

          <Badge
            variant="outline"
            className={
              isAdmin
                ? "inline-flex shrink-0 gap-1 border-blue-200 bg-blue-50 px-1.5 py-0 text-[10px] font-medium text-blue-700 hover:bg-blue-50 sm:hidden"
                : "inline-flex shrink-0 gap-1 border-border bg-muted/60 px-1.5 py-0 text-[10px] font-medium text-muted-foreground hover:bg-muted/60 sm:hidden"
            }
          >
            {isAdmin ? (
              <ShieldCheckIcon className="size-2.5" />
            ) : (
              <UserRoundIcon className="size-2.5" />
            )}

            {isAdmin ? "Admin" : "Member"}
          </Badge>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              aria-label={`Actions for ${name}`}
            />
          }
        >
          <MoreHorizontalIcon className="size-5" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-52"
        >
          <DropdownMenuItem
            disabled={isUpdating || isAdmin}
            onClick={() =>
              onRoleChange(id, MemberRole.ADMIN)
            }
          >
            <ShieldCheckIcon className="mr-2 size-4" />
            Make administrator
          </DropdownMenuItem>

          <DropdownMenuItem
            disabled={isUpdating || !isAdmin}
            onClick={() =>
              onRoleChange(id, MemberRole.MEMBER)
            }
          >
            <UserRoundIcon className="mr-2 size-4" />
            Make member
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            disabled={isDeleting}
            onClick={() => onRemove(id)}
            className="text-destructive focus:text-destructive"
          >
            <Trash2Icon className="mr-2 size-4" />
            Remove member
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};