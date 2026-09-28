import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";

import { Navigation } from "./navigation";
import { WorkspaceSwitcher } from "./workspace-switcher";
import { Projects } from "./projects";

export const Sidebar = () => {
  return (
    <aside className="flex h-full w-full flex-col border-r bg-sidebar">
      {/* Header */}
      <div className="px-4 pt-5">
        <Link
          href="/"
          className="flex h-10 items-center rounded-lg px-2 transition-colors hover:bg-sidebar-accent"
        >
          <Image
            src="/logo.svg"
            alt="Jira Clone"
            width={142}
            height={32}
            priority
          />
        </Link>
      </div>

      {/* Workspace */}
      <div className="px-3 pt-7">
        <Suspense fallback={null}>
          <WorkspaceSwitcher />
        </Suspense>
      </div>

      {/* Navigation */}
      <div className="px-3 pt-7">
        <Navigation />
      </div>

      <div className="px-3 pt-7">
        <Suspense fallback={null}>
          <Projects />
        </Suspense>
      </div>
    </aside>
  );
};
