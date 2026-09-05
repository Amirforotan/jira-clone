"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Sidebar } from "./sidebar";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet";

export const MobileSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Sheet
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <SheetTrigger
        aria-label="Open navigation menu"
        className={cn(
          buttonVariants({
            variant: "outline",
            size: "icon",
          }),
          "size-9 lg:hidden"
        )}
      >
        <Menu className="size-4" />
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-70 p-0 sm:max-w-70"
      >
        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};