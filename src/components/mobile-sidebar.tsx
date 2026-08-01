"use client";

import { MenuIcon } from "lucide-react";

import { Sidebar } from "./sidebar";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger
} from "./ui/sheet";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export const MobileSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Sheet modal={false} open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className={cn(
          buttonVariants({ variant: "secondary", size: "icon" }),
          "lg:hidden"
        )}
      >
        <MenuIcon className="size-4 text-neutral-500" />
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};
