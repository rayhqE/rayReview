import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { requireAuth } from "@/features/auth/actions";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { PullRequestsList } from "@/features/pull-requests/components/pull-requests-list";
import { getPullRequests } from "@/features/pull-requests/server/get-pull-requests";

export const metadata: Metadata = {
  title: "Pull Requests",
};

export default async function DashboardPullRequestsPage() {
  const session = await requireAuth();
  const pullRequests = await getPullRequests(session.user.id);

  let content;

  if (!pullRequests) {
    content = (
      <div className="flex flex-col items-center gap-4 py-16">
        <p className="text-sm text-muted-foreground">
          Install the GitHub App first to get reviews.
        </p>
        <Button asChild>
          <Link href={DASHBOARD_ROUTES.github}>Go to GitHub App</Link>
        </Button>
      </div>
    );
  } else if (pullRequests.length === 0) {
    content = (
      <p className="py-16 text-center text-sm text-muted-foreground">
        No pull requests yet. Open one on a connected repository to get a
        review.
      </p>
    );
  } else {
    content = <PullRequestsList pullRequests={pullRequests} />;
  }

  return (
    <>
      <DashboardHeader
        title="Pull Requests"
        description="Your latest pull requests and their AI reviews."
      />
      <div className="p-6">{content}</div>
    </>
  );
}
