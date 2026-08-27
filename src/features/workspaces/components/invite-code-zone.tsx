"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Check,
  Copy,
  Link2,
  Loader,
  RefreshCcw,
  Share2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

import { useConfirm } from "@/hooks/use-confirm";
import { useResetInviteCode } from "../api/use-reset-invite-code";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface InviteCodeZoneProps {
  workspaceId: string;
  inviteCode: string;
  disabled?: boolean;
}

export const InviteCodeZone = ({
  workspaceId,
  inviteCode,
  disabled = false,
}: InviteCodeZoneProps) => {
  const router = useRouter();

  const {
    mutate: resetInviteCode,
    isPending: isResettingInviteCode,
  } = useResetInviteCode();

  const [ResetDialog, confirmReset] = useConfirm(
    "Reset invite link?",
    "This will invalidate the current invite link. Anyone using the old link will no longer be able to use it.",
    "destructive",
  );

  const handleReset = async () => {
    const ok = await confirmReset();

    if (!ok) {
      return;
    }

    resetInviteCode(
      {
        param: { workspaceId },
      },
      {
        onSuccess: () => {
          router.refresh();
        },
      },
    );
  };

  const [isCopied, setIsCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const inviteLink = origin
    ? `${origin}/workspaces/${workspaceId}/join/${inviteCode}`
    : "";

  const handleCopy = async () => {
    if (disabled || isCopied) {
      return;
    }

    try {
      await navigator.clipboard.writeText(inviteLink)
        .then(() => {
          toast.success("Invite link copied to clipboard");
        });

      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy invite link:", error);
    }
  };

  return (
    <>
      {ResetDialog}

      <Card className="w-full overflow-hidden border-border/60 bg-background shadow-sm">
        <CardContent className="p-0">
          {/* Header */}
          <div className="border-b border-border/60 bg-muted/20 px-4 py-5 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-start gap-3.5">
                <div
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-accent text-primary-500"
                >
                  <Share2 className="size-4.5" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
                    Invite members
                  </h3>

                  <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground sm:text-sm">
                    Invite people to this workspace using a secure link or a
                    short invite code.
                  </p>
                </div>
              </div>

              {/* Destructive action */}
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isResettingInviteCode}
                onClick={handleReset}
                className="h-9 w-full shrink-0 gap-2 rounded-lg border-destructive/30 px-3 text-xs font-medium text-destructive hover:border-destructive/50 hover:bg-destructive/5 hover:text-destructive sm:w-auto"
              >
                {isResettingInviteCode ? (
                  <>
                    <Loader className="size-3.5 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  <>
                    <RefreshCcw className="size-3.5" />
                    Reset invite
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-7 p-4 sm:p-6">
            {/* Invite link */}
            <section
              aria-labelledby="invite-link-title"
              className="space-y-3.5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4
                      id="invite-link-title"
                      className="text-sm font-semibold text-foreground"
                    >
                      Invite link
                    </h4>

                    {!disabled && (
                      <Badge className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                        Active
                      </Badge>
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                    Anyone with this link can use it to request access to this
                    workspace.
                  </p>
                </div>

                {disabled && (
                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    Invites disabled
                  </span>
                )}
              </div>

              <div
                className="rounded-xl border border-border/70 bg-muted/30 p-3 sm:p-3.5"
              >
                {disabled ? (
                  <div className="flex min-h-10 items-center gap-2.5 rounded-lg border border-border/60 bg-background px-3 text-xs text-muted-foreground sm:text-sm">
                    <Link2 className="size-4 shrink-0 text-muted-foreground/60" />
                    <span>
                      Invite links are currently disabled for this workspace.
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <div className="relative min-w-0 flex-1">
                      <Link2
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60"
                      />

                      <Input
                        readOnly
                        value={inviteLink}
                        aria-label="Workspace invite link"
                        aria-busy={!inviteLink}
                        placeholder="Generating invite link..."
                        className="h-10 w-full rounded-lg border-border/70 bg-background pl-9 pr-3 text-xs text-foreground shadow-none focus-visible:ring-2 focus-visible:ring-primary/20 sm:text-sm"
                      />
                    </div>

                    <Button
                      type="button"
                      variant={isCopied ? "secondary" : "default"}
                      disabled={disabled || !inviteLink}
                      onClick={handleCopy}
                      aria-label={isCopied ? "Invite link copied" : "Copy invite link"}
                      className="h-10 w-full shrink-0 rounded-lg px-4 text-xs font-medium shadow-sm transition-colors sm:w-auto sm:min-w-27 sm:text-sm"
                    >
                      {isCopied ? (
                        <>
                          <Check className="mr-2 size-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2 size-3.5" />
                          Copy link
                        </>
                      )}
                    </Button>
                  </div>
                )}

                <div className="mt-2.5 flex items-start gap-2" aria-live="polite"
                >
                  <p className="text-[11px] leading-4.5 text-muted-foreground sm:text-xs">
                    {disabled
                      ? "Enable workspace invitations to generate and share an invite link."
                      : "Share this link with teammates. Resetting the invite will immediately invalidate the current link."}
                  </p>
                </div>
              </div>
            </section>

            {/* Divider */}
            <Separator />

            {/* Current code */}
            <section
              aria-labelledby="invite-code-title"
              className="rounded-xl border border-border/60 bg-muted/20 p-4 sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Check className="size-4" />
                    <h4
                      id="invite-code-title"
                      className="text-sm font-semibold text-foreground">
                      Current code
                    </h4>
                  </div>

                  <p className="mt-1.5 max-w-xl text-xs leading-5 text-muted-foreground sm:text-sm">
                    Resetting the invite generates a new code and immediately
                    invalidates the previous invite link.
                  </p>
                </div>

                <div
                  className="flex w-full shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background px-4 py-3 sm:w-auto sm:min-w-37.5"
                >
                  <code
                    aria-label={`Current code: ${inviteCode}`}
                    className="select-all text-sm font-semibold tracking-[0.2em] text-foreground sm:text-base"
                  >
                    {inviteCode}
                  </code>
                </div>
              </div>
            </section>
          </div>
        </CardContent>
      </Card>
    </>
  );
};