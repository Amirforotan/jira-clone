"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const pathname = usePathname();
  const isSignIn = pathname === "/sign-in";

  return (
    <main className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Brand / Product Panel */}
        <section className="relative hidden overflow-hidden bg-neutral-950 text-white lg:flex">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute -left-32 -top-32 size-96 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 size-96 rounded-full bg-violet-500/20 blur-3xl" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_35%)]" />

            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          <div className="relative z-10 flex w-full flex-col p-8 xl:p-12">
            {/* Logo */}
            <Link href="/" className="inline-flex w-fit">
              <Image
                src="/logo.svg"
                alt="Jira Clone"
                width={152}
                height={28}
                className="brightness-0 invert"
                priority
              />
            </Link>

            {/* Main content */}
            <div className="my-auto max-w-xl py-16">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80 backdrop-blur">
                <Sparkles className="size-4" />
                <span>Modern project management</span>
              </div>

              <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
                Manage your work.
                <br />
                <span className="text-white/55">Move your team forward.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-white/60 xl:text-lg">
                Organize projects, track tasks, collaborate with your team,
                and keep everything moving from one simple workspace.
              </p>

              {/* Feature list */}
              <div className="mt-10 space-y-4">
                {[
                  "Organize projects and tasks effortlessly",
                  "Collaborate with your team in one workspace",
                  "Keep your workflow clear and productive",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-white/75"
                  >
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <CheckCircle2 className="size-4 text-white" />
                    </div>

                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Product preview */}
              <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/6 p-3 shadow-2xl backdrop-blur-sm">
                <div className="rounded-xl border border-white/10 bg-neutral-900/90 p-4">
                  {/* Fake browser header */}
                  <div className="mb-5 flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />

                    <div className="ml-3 h-5 flex-1 rounded-md bg-white/5" />
                  </div>

                  {/* Fake dashboard */}
                  <div className="grid grid-cols-[72px_1fr] gap-4">
                    <div className="space-y-2">
                      <div className="h-7 rounded-lg bg-white/10" />
                      <div className="h-7 rounded-lg bg-white/5" />
                      <div className="h-7 rounded-lg bg-white/5" />
                      <div className="h-7 rounded-lg bg-white/5" />
                    </div>

                    <div>
                      <div className="mb-4 h-6 w-40 rounded-md bg-white/10" />

                      <div className="grid grid-cols-3 gap-3">
                        {["Todo", "In Progress", "Done"].map((column) => (
                          <div
                            key={column}
                            className="rounded-lg border border-white/5 bg-white/3 p-2"
                          >
                            <div className="mb-3 h-3 w-12 rounded bg-white/10" />

                            <div className="space-y-2">
                              <div className="h-16 rounded-md bg-white/5" />
                              <div className="h-12 rounded-md bg-white/5" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>© {new Date().getFullYear()} Jira Clone</span>

              <span className="flex items-center gap-1.5">
                Built for productive teams
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </div>
        </section>

        {/* Auth Panel */}
        <section className="flex min-h-screen flex-col">
          {/* Mobile header */}
          <header className="flex items-center justify-between p-5 lg:hidden">
            <Link href="/">
              <Image
                src="/logo.svg"
                alt="Jira Clone"
                width={140}
                height={26}
                priority
              />
            </Link>

            <Link href={isSignIn ? "/sign-up" : "/sign-in"}>
              <Button variant="outline" size="sm">
                {isSignIn ? "Create account" : "Sign in"}
              </Button>
            </Link>
          </header>

          {/* Desktop top navigation */}
          <header className="hidden items-center justify-end px-8 py-6 lg:flex xl:px-12">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>
                {isSignIn
                  ? "Don't have an account?"
                  : "Already have an account?"}
              </span>

              <Link href={isSignIn ? "/sign-up" : "/sign-in"}>
                <Button variant="outline" size="sm">
                  {isSignIn ? "Create account" : "Sign in"}
                </Button>
              </Link>
            </div>
          </header>

          {/* Auth content */}
          <div className="flex flex-1 items-start justify-center px-4 py-8 sm:px-10 lg:px-12 lg:py-10">
            <div className="w-full max-w-md">{children}</div>
          </div>

          {/* Mobile footer */}
          <footer className="px-5 pb-6 text-center text-xs text-muted-foreground lg:hidden">
            By continuing, you agree to our Terms of Service and Privacy
            Policy.
          </footer>
        </section>
      </div>
    </main>
  );
};

export default AuthLayout;
