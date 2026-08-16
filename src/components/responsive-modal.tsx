import { useMedia } from "react-use";

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

import {
  Drawer,
  DrawerContent,
} from "@/components/ui/drawer";

interface ResponsiveModalProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ResponsiveModal = ({
  children,
  open,
  onOpenChange,
}: ResponsiveModalProps) => {
  const isDesktop = useMedia("(min-width: 1024px)", true);

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="w-full sm:max-w-lg p-0 border-none overflow-hidden max-h-[85vh]"
        >
          <div className="max-h-[85vh] overflow-y-auto hide-scrollbar">
            {children}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      showSwipeHandle
      swipeDirection="down"
    >
      <DrawerContent
        className="max-h-[92vh] rounded-t-3xl border-t bg-background shadow-2xl pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className="max-h-[calc(92vh-24px)] overflow-y-auto overscroll-contain hide-scrollbar px-4 pb-6"
        >
          {children}
        </div>
      </DrawerContent>
    </Drawer>
  );
};