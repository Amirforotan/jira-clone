"use client";

import { AlertTriangle, Trash2, Loader } from "lucide-react";

import { useConfirm } from "@/hooks/use-confirm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { useDeleteWorkspace } from "../api/use-delete-workspace";

interface DangerZoneProps {
  workspaceId: string;
  disabled?: boolean;
}

export const DangerZone = ({
  workspaceId,
  disabled = false,
}: DangerZoneProps) => {
  const {
    mutate: deleteWorkspace,
    isPending: isDeletingWorkspace,
  } = useDeleteWorkspace();

  const [DeleteDialog, confirmDelete] = useConfirm(
    "Delete Workspace?",
    "This will permanently delete the workspace and all of its associated data. This action cannot be undone.",
    "destructive",
  );

  const handleDelete = async () => {
    const ok = await confirmDelete();

    if (!ok) {
      return;
    }

    deleteWorkspace(
      {
        param: { workspaceId },
      },
      {
        onSuccess: () => {
          window.location.href = "/";
        },
      },
    );
  };

  const isDisabled = disabled || isDeletingWorkspace;

  return (
    <>
      {DeleteDialog}

      <Card className="w-full overflow-hidden border border-red-200/70 bg-white shadow-none">
        <CardContent className="p-0">
          {/* Danger Zone Header */}
          <div className="border-b border-red-100 px-4 py-4 sm:px-6">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600">
                <AlertTriangle className="size-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-red-900">
                    Danger Zone
                  </h3>

                  <Badge className="bg-white border-red-200 px-2 py-0.5 text-[10px] uppercase" variant="destructive">
                    Permanent action
                  </Badge>
                </div>

                <p className="mt-1 text-xs leading-5 text-red-700/80 sm:text-sm">
                  Actions in this section can permanently affect your
                  workspace and its data.
                </p>
              </div>
            </div>
          </div>

          {/* Delete Workspace */}
          <div className="p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-neutral-900">
                  Delete workspace
                </h4>

                <p className="mt-1 text-xs leading-5 text-neutral-500 sm:text-sm">
                  Permanently delete this workspace and all of its
                  associated projects, tasks, members, and data. This
                  action cannot be undone.
                </p>
              </div>

              {/* Action Button Container */}
              <div className="pt-2 sm:pt-0 sm:shrink-0">
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  disabled={isDisabled}
                  onClick={handleDelete}
                  className="min-h-9.5 w-full justify-center rounded-lg px-4 text-xs font-medium shadow-sm transition-all hover:shadow-md sm:w-auto sm:text-sm"
                >
                  {isDeletingWorkspace ? (
                    <>
                      <Loader className="mr-2 size-3.5 animate-spin" />
                      Deleting workspace...
                    </>
                  ) : (
                    <>
                      <Trash2 className="mr-2 size-3.5" />
                      Delete workspace
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};
