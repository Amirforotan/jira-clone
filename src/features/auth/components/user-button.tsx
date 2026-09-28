"use client";

import {
  ChevronRight,
  CircleUserRound,
  Loader,
  LogOut,
  Settings,
  ShieldCheck,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useLogout } from "../api/use-logout";
import { useCurrent } from "../api/use-current";

export const UserButton = () => {
  const { mutate: logout } = useLogout();
  const { data: user, isLoading } = useCurrent();

  if (isLoading) {
    return (
      <div className="flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100">
        <Loader className="size-4 animate-spin text-neutral-500" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const { name, email } = user;

  const avatarFallback =
    name?.charAt(0).toUpperCase() ||
    email?.charAt(0).toUpperCase() ||
    "U";

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Open user menu"
        className="group relative flex size-10 items-center justify-center rounded-full outline-none transition-all duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2"
      >
        <Avatar
          className="size-10 border border-neutral-200 shadow-sm transition-all duration-200 group-hover:border-neutral-300 group-hover:shadow-md"
        >
          <AvatarFallback
            className="bg-linear-to-br from-neutral-100 to-neutral-200 text-sm font-semibold text-neutral-700"
          >
            {avatarFallback}
          </AvatarFallback>
        </Avatar>
        <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2border-whit bg-emerald-500" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        side="bottom"
        sideOffset={10}
        className="w-75 overflow-hidden rounded-xl border border-neutral-200 bg-white p-0 shadow-xl shadow-neutral-200/50
          data-[state=open]:animate-in
          data-[state=closed]:animate-out
          data-[state=closed]:fade-out-0
          data-[state=open]:fade-in-0
          data-[state=closed]:zoom-out-95
          data-[state=open]:zoom-in-95
          data-[side=bottom]:slide-in-from-top-2
        "
      >
        {/* Profile Header */}
        <div className="bg-linear-to-b from-neutral-50 to-white px-4 pb-4 pt-5">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <Avatar className="size-12 border border-neutral-200 shadow-sm">
                <AvatarImage src="" alt={name || "User"} />

                <AvatarFallback className="bg-linear-to-br from-neutral-100 to-neutral-200 text-lg font-semibold text-neutral-700">
                  {avatarFallback}
                </AvatarFallback>
              </Avatar>

              <span
                className="
                  absolute bottom-0 right-0
                  size-3 rounded-full
                  border-2 border-white
                  bg-emerald-500
                "
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-semibold text-neutral-900">
                  {name || "User"}
                </p>

                <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                  Online
                </span>
              </div>

              <p className="mt-0.5 truncate text-xs text-neutral-500">
                {email}
              </p>
            </div>
          </div>
        </div>

        <DropdownMenuSeparator className="m-0" />

        {/* Account Section */}
        <div className="p-2">
          <p className="px-2 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Account
          </p>

          <DropdownMenuItem
            className="group flex h-auto cursor-pointer items-center rounded-lg px-2.5 py-2.5 outline-none transition-colors focus:bg-neutral-100 data-highlighted:bg-neutral-100"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors group-hover:bg-white group-hover:shadow-sm">
              <CircleUserRound className="size-4" />
            </div>

            <div className="ml-3 min-w-0 flex-1">
              <p className="text-sm font-medium text-neutral-800">
                Profile
              </p>

              <p className="truncate text-xs text-neutral-500">
                Manage your profile
              </p>
            </div>

            <ChevronRight className="ml-2 size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
          </DropdownMenuItem>

          <DropdownMenuItem
            className="group flex h-auto cursor-pointer items-center rounded-lg px-2.5 py-2.5 outline-none transition-colors focus:bg-neutral-100 data-highlighted:bg-neutral-100"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors group-hover:bg-white group-hover:shadow-sm">
              <Settings className="size-4" />
            </div>

            <div className="ml-3 min-w-0 flex-1">
              <p className="text-sm font-medium text-neutral-800">
                Settings
              </p>

              <p className="truncate text-xs text-neutral-500">
                Preferences and account settings
              </p>
            </div>

            <ChevronRight className="ml-2 size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
          </DropdownMenuItem>

          <DropdownMenuItem
            className="group flex h-auto cursor-pointer items-center rounded-lg px-2.5 py-2.5 outline-none transition-colors focus:bg-neutral-100 data-highlighted:bg-neutral-100"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors group-hover:bg-white group-hover:shadow-sm">
              <ShieldCheck className="size-4" />
            </div>

            <div className="ml-3 min-w-0 flex-1">
              <p className="text-sm font-medium text-neutral-800">
                Security
              </p>

              <p className="truncate text-xs text-neutral-500">
                Password and security options
              </p>
            </div>

            <ChevronRight className="ml-2 size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator className="mx-2" />

        {/* Logout */}
        <div className="p-2">
          <DropdownMenuItem
            onClick={() => logout({})}
            className="group flex h-10 cursor-pointer items-center rounded-lg px-2.5 text-red-600 outline-none transition-colors focus:bg-red-50 focus:text-red-700 data-highlighted:bg-red-50 data-highlighted:text-red-700"
          >
            <div className="flex size-8 items-center justify-center rounded-md bg-red-50 transition-colors group-hover:bg-red-100">
              <LogOut className="size-4" />
            </div>

            <div className="ml-3 flex-1">
              <p className="text-sm font-medium">
                Log out
              </p>
            </div>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};