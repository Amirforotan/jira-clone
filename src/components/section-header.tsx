import { PlusIcon } from "lucide-react";

import { Button } from "./ui/button";

interface SectionHeaderProps {
  title: string;
  description: string;
  count: number;
  icon: React.ReactNode;
  onCreate?: () => void;
}

export const SectionHeader = ({
  title,
  description,
  count,
  icon,
  onCreate,
}: SectionHeaderProps) => {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 items-start gap-3">
        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground shadow-sm">
          {icon}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-base font-semibold tracking-tight">
              {title}
            </h2>

            <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {count}
            </span>
          </div>

          <p className="mt-0.5 text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      {onCreate && (
        <Button
          variant="ghost"
          size="icon"
          className="size-8 shrink-0 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={onCreate}
          aria-label={`Create ${title.toLowerCase().slice(0, -1)}`}
        >
          <PlusIcon className="size-4" />
        </Button>
      )}
    </div>
  );
};