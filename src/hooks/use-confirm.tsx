import { JSX, useState } from "react";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { ResponsiveModal } from "@/components/responsive-modal";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const useConfirm = (
  title: string,
  message: string,
  variant: ButtonVariant = "default"
): [JSX.Element, () => Promise<boolean>] => {
  const [promise, setPromise] = useState<{
    resolve: (value: boolean) => void;
  } | null>(null);

  const confirm = () => {
    return new Promise<boolean>((resolve) => {
      setPromise({ resolve });
    });
  };

  const handleClose = () => {
    setPromise(null);
  };

  const handleConfirm = () => {
    promise?.resolve(true);
    handleClose();
  };

  const handleCancel = () => {
    promise?.resolve(false);
    handleClose();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleClose();
    }
  };

  // Here, we are creating an element, not a component.
  const dialog = (
    <ResponsiveModal
      open={promise !== null}
      onOpenChange={handleOpenChange}
    >
      <Card className="w-full border-0 bg-background shadow-none">
        <CardHeader className="space-y-2 px-6 pt-6 pb-2 sm:px-7 sm:pt-7">
          <CardTitle className="text-lg font-semibold tracking-tight sm:text-xl">
            {title}
          </CardTitle>

          <CardDescription className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-[15px]">
            {message}
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6 pt-5 pb-6 sm:px-7 sm:pb-7">
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="h-10 w-full sm:w-auto sm:min-w-24"
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant={variant}
              onClick={handleConfirm}
              className="h-10 w-full sm:w-auto sm:min-w-24"
            >
              Confirm
            </Button>
          </div>
        </CardContent>
      </Card>
    </ResponsiveModal>
  );

  return [dialog, confirm];
};
