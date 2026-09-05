import { UserButton } from "@/features/auth/components/user-button";

import { MobileSidebar } from "./mobile-sidebar";

export const Navbar = () => {
  return (
    <nav className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="hidden flex-col lg:flex">
        <h1 className="text-xl font-semibold tracking-tight">
          Home
        </h1>

        <p className="mt-0.5 text-sm text-muted-foreground">
          Monitor all of your projects and tasks here
        </p>
      </div>

      <MobileSidebar />

      <UserButton />
    </nav>
  );
};