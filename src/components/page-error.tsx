import { AlertTriangleIcon } from "lucide-react";

interface PageErrorProps {
  message: string;
}

export const PageError = ({
  message = "Something went wrong",
}: PageErrorProps) => {
  return (
    <div
      role="alert"
      className="flex h-full min-h-60 items-center justify-center px-6"
    >
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangleIcon className="size-5 text-destructive" />
        </div>

        <h2 className="text-sm font-semibold text-foreground">
          Something went wrong
        </h2>

        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
          {message}
        </p>
      </div>
    </div>
  );
};