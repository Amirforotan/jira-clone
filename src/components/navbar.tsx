"use client";

import { usePathname } from "next/navigation";

import { UserButton } from "@/features/auth/components/user-button";

import { MobileSidebar } from "./mobile-sidebar";

const pathnameMap = {
  tasks: {
    title: "My Tasks",
    description: "View and manage your assigned tasks.",
  },
  projects: {
    title: "Projects",
    description: "View and manage your projects.",
  },
};

const defaultMap = {
  title: "Overview",
  description: "Keep track of your projects and tasks in one place.",
};

export const Navbar = () => {
  const pathname = usePathname();
  const pathnameParts = pathname.split("/");
  const pathnameKey = pathnameParts[3] as keyof typeof pathnameMap;

  const { title, description } = pathnameMap[pathnameKey] || defaultMap;

  return (
    <nav className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="hidden flex-col lg:flex">
        <h1 className="text-xl font-semibold tracking-tight">
          {title}
        </h1>

        <p className="mt-0.5 text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      <MobileSidebar />

      <UserButton />
    </nav>
  );
};