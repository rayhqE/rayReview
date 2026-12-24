"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowRightIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { Floating3DParticles } from "@/components/ui/floating-3d-particles";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

export function DashboardHero() {
  const { resolvedTheme } = useTheme();
  const color = resolvedTheme === "light" ? "#000000" : "#ffffff";

  return (
    <div className="relative flex min-h-[500px] w-full flex-1 items-center justify-center overflow-hidden border bg-background">
      <Floating3DParticles color={color} />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Welcome to rayReview
        </h2>
        <p className="max-w-xl text-base text-muted-foreground md:text-lg">
          Connect a repository and get an AI review on your next pull request.
        </p>
        <Button asChild size="lg">
          <Link href={DASHBOARD_ROUTES.repos}>
            View repositories
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </div>
  );
}
