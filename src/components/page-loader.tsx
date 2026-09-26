import { LoaderIcon } from "lucide-react";

export const PageLoader = () => {
  return (
    <div className="flex h-screen min-h-60 items-center justify-center">
      <LoaderIcon
        aria-label="Loading"
        className="size-5 animate-spin text-muted-foreground"
      />
    </div>
  );
};