import { requireAuth } from "@/features/auth/actions";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { GithubConnectCard } from "@/features/github/components/github-connect-card";
import { getInstallationStatus } from "@/features/github/server/installation";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "GitHub App · Dashboard",
};
const DashboardGithubPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) => {
  const { error } = await searchParams;
  const session = await requireAuth();
  const installation = await getInstallationStatus(session.user.id);

  return (
    <>
      <DashboardHeader
        title="GitHub App"
        description="Install or disconnect the reviewer app on your GitHub account."
      />
      {error === "unverified" ? (
        <p role="alert" className="px-6 pt-6 text-sm text-destructive">
          We couldn&apos;t confirm that your GitHub account has access to that
          installation. Sign out, sign in again and retry.
        </p>
      ) : null}
      <GithubConnectCard userId={session.user.id} installation={installation} />
    </>
  );
};

export default DashboardGithubPage;
