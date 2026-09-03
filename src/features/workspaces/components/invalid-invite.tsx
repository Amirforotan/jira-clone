import Link from "next/link";
import { Building2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

export const InvalidInvite = () => {
  return (
    <Card className="w-full overflow-hidden border shadow-sm">
      <CardContent className="flex min-h-105 flex-col items-center justify-center px-6 text-center sm:px-10">
        <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border bg-muted/50">
          <Building2 className="size-7 text-muted-foreground" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">
          Invitation unavailable
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          This invitation link is invalid or has expired.
          Please ask the workspace administrator for a new invitation.
        </p>

        <Button variant="secondary" className="mt-6">
          <Link href="/">
            <span>Back to Home</span>
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};