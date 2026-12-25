import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { requireAuth } from "@/features/auth/actions";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { AiReviewMarkdown } from "@/features/pull-requests/components/ai-review-markdown";
import { PullRequestStatus } from "@/features/pull-requests/components/pull-request-status";
import { getPullRequest } from "@/features/pull-requests/server/get-pull-requests";

export const metadata: Metadata = {
  title: "Review",
};

export default async function DashboardPullRequestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireAuth();
  const pullRequest = await getPullRequest(session.user.id, id);

  if (!pullRequest) {
    notFound();
  }

  const { repoFullName, prNumber } = pullRequest;

  return (
    <>
      <DashboardHeader
        title={pullRequest.title}
        description={`${repoFullName} #${prNumber}`}
      />
      <div className="flex max-w-4xl flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <PullRequestStatus status={pullRequest.status} />
          <Link href={DASHBOARD_ROUTES.pullRequest} className="hover:underline">
            All pull requests
          </Link>
          <a
            href={`https://github.com/${repoFullName}/pull/${prNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            View on GitHub
          </a>
        </div>
        <div className="border border-border p-4 text-sm">
          {pullRequest.reviewComment ? (
            <AiReviewMarkdown>{pullRequest.reviewComment}</AiReviewMarkdown>
          ) : (
            <p className="text-muted-foreground">
              There is no review for this pull request yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
