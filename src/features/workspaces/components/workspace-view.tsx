"use client";

import Image from "next/image";
import {
  Building2,
  Check,
  Users,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

interface WorkspaceViewProps {
  workspace: {
    $id: string;
    name: string;
    imageUrl: string;
  };
}

export const WorkspaceView = ({
  workspace,
}: WorkspaceViewProps) => {

  return (
    <div className="flex w-full flex-col gap-4">
      {/* Workspace information */}
      <Card className="w-full overflow-hidden border-border/60 bg-background shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/20 px-6 py-6 sm:px-8">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-accent text-primary">
              <Building2 className="size-5" />
            </div>

            <div className="min-w-0">
              <CardTitle className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Workspace
              </CardTitle>

              <p className="mt-1 max-w-lg text-sm leading-5 text-muted-foreground">
                View information about this workspace and your
                membership.
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6 sm:p-8">
          <div className="space-y-7">
            {/* Workspace identity */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative shrink-0">
                {workspace.imageUrl ? (
                  <div className="relative size-20 overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
                    <Image
                      src={workspace.imageUrl}
                      alt={`${workspace.name} workspace icon`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <Avatar className="size-20 rounded-2xl border border-border/70 bg-background shadow-sm">
                    <AvatarFallback className="rounded-2xl bg-muted text-xl font-semibold text-muted-foreground">
                      {workspace.name
                        .charAt(0)
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-lg font-semibold text-foreground sm:text-xl">
                    {workspace.name}
                  </h2>
                </div>

                <p className="mt-1 text-sm text-muted-foreground">
                  Workspace ID:{" "}
                  <span className="font-mono text-xs">
                    {workspace.$id}
                  </span>
                </p>
              </div>
            </div>

            <Separator />

            {/* Membership information */}
            <section className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Your membership
                </h3>

                <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                  Your current role and access level in this
                  workspace.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {/* Role */}
                <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background">
                      <Users className="size-4 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Your role
                      </p>

                      <p className="mt-1 text-sm font-semibold text-foreground">
                        Member
                      </p>
                    </div>
                  </div>
                </div>

                {/* Membership status */}
                <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-600">
                      <Check className="size-4" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Membership status
                      </p>

                      <p className="mt-1 text-sm font-semibold text-foreground">
                        Active member
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Read-only notice */}
            <div className="rounded-xl border border-border/60 bg-muted/30 px-4 py-3.5">
              <p className="text-xs leading-5 text-muted-foreground sm:text-sm">
                You have read-only access to workspace settings.
                Only workspace administrators can change workspace
                details or manage invitation links.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};