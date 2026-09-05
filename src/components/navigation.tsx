"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Settings,
  Users,
} from "lucide-react";
import {
  GoCheckCircle,
  GoCheckCircleFill,
  GoHome,
  GoHomeFill,
} from "react-icons/go";

import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { cn } from "@/lib/utils";

const routes = [
  {
    label: "Home",
    href: "",
    icon: GoHome,
    activeIcon: GoHomeFill,
  },
  {
    label: "My Tasks",
    href: "/tasks",
    icon: GoCheckCircle,
    activeIcon: GoCheckCircleFill,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    activeIcon: Settings,
  },
  {
    label: "Members",
    href: "/members",
    icon: Users,
    activeIcon: Users,
  },
];

export const Navigation = () => {
  const workspaceId = useWorkspaceId();
  const pathname = usePathname();

  const overviewRoutes = routes.slice(0, 2);
  const workspaceRoutes = routes.slice(2);

  const renderRoute = (item: (typeof routes)[number]) => {
    const fullHref = `/workspaces/${workspaceId}${item.href}`;
    const isActive = pathname === fullHref;

    const Icon = isActive ? item.activeIcon : item.icon;

    return (
      <li key={item.href}>
        <Link
          href={fullHref}
          className={cn(
            "group flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium",
            "transition-all duration-200",
            "text-muted-foreground",
            "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            isActive &&
              "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
          )}
        >
          <Icon
            className={cn(
              "size-4.5 shrink-0 transition-colors",
              isActive
                ? "text-primary"
                : "text-muted-foreground group-hover:text-foreground"
            )}
          />

          <span className="truncate">
            {item.label}
          </span>

          {item.label === "My Tasks" && (
            <span
              className={cn(
                "ml-auto flex min-w-5 items-center justify-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                isActive
                  ? "bg-background text-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              0
            </span>
          )}
        </Link>
      </li>
    );
  };

  return (
    <nav className="space-y-7">
      {/* Overview */}
      <div>
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          Overview
        </p>

        <ul className="space-y-1">
          {overviewRoutes.map(renderRoute)}
        </ul>
      </div>

      {/* Workspace */}
      <div>
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          Workspace
        </p>

        <ul className="space-y-1">
          {workspaceRoutes.map(renderRoute)}
        </ul>
      </div>
    </nav>
  );
};