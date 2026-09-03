import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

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

interface AlreadyMemberProps {
  workspace: {
    $id: string;
    name: string;
    imageUrl: string | null;
  };

  onOpenWorkspace: () => void;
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

export const AlreadyMember = ({
  workspace,
  onOpenWorkspace,
}: AlreadyMemberProps) => {
  return (
    <Card className="w-full overflow-hidden border shadow-sm">
      <CardHeader className="px-6 pb-5 pt-8 text-center sm:px-10 sm:pt-10">
        <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-2xl border bg-muted/50">
          <Avatar className="size-20 rounded-2xl border">
            <AvatarImage
              src={workspace.imageUrl ?? undefined}
              alt={workspace.name}
            />

            <AvatarFallback className="rounded-2xl text-xl font-semibold">
              {getWorkspaceInitials(workspace.name)}
            </AvatarFallback>
          </Avatar>
        </div>

        <Badge
          variant="secondary"
          className="mx-auto mb-4 w-fit rounded-full px-3 py-1"
        >
          Already a member <Check className="size-2" />
        </Badge>

        <CardTitle className="text-2xl font-bold tracking-tight">
          Welcome back
        </CardTitle>

        <CardDescription className="mx-auto mt-3 max-w-md leading-6">
          You&apos;re already a member of{" "}
          <strong>{workspace.name}</strong>.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pb-8 sm:px-10">
        <Button
          className="w-full"
          size="lg"
          onClick={onOpenWorkspace}
        >
          Open Workspace
          <ArrowRight className="size-4" />
        </Button>

        <Button
          variant="ghost"
          className="mt-2 w-full"
        >
          <Link href="/">
            <span>Back to Home</span>
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};