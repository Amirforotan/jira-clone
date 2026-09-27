import { PlusIcon } from "lucide-react";

import { Button } from "./ui/button";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

export const EmptyState = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
        {icon}
      </div>

      <h3 className="text-sm font-medium">
        {title}
      </h3>

      <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
        {description}
      </p>

      <Button
        variant="outline"
        size="sm"
        className="mt-4"
        onClick={onAction}
      >
        <PlusIcon className="mr-1.5 size-3.5" />
        {actionLabel}
      </Button>
    </div>
  );
};