"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const pathname = usePathname();
  const isSignIn = pathname === "/sign-in";

  return (
    <main className="bg-neutral-100 min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-screen-2xl flex-col p-4">
        {/* Header */}
        <nav className="flex items-center justify-between">
          <Image src="/logo.svg" alt="logo" width={152} height={28} />
          <Link href={isSignIn ? "/sign-up" : "/sign-in"}>
            <Button variant="secondary">
              {isSignIn ? "Sign Up" : "Login"}
            </Button>
          </Link>
        </nav>  

        {/* Content */}
        <div className="flex flex-1 items-center justify-center py-6 md:py-10">
          {children}
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;
