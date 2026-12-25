import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import type { getPullRequests } from "../server/get-pull-requests";
import { PullRequestStatus } from "./pull-request-status";

type PullRequests = NonNullable<Awaited<ReturnType<typeof getPullRequests>>>;

export function PullRequestsList({
  pullRequests,
}: {
  pullRequests: PullRequests;
}) {
  return (
    <div className="border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Pull request</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pullRequests.map((pullRequest) => (
            <TableRow key={pullRequest.id}>
              <TableCell>
                <Link
                  href={`${DASHBOARD_ROUTES.pullRequest}/${pullRequest.id}`}
                  className="font-medium hover:underline"
                >
                  {pullRequest.title}
                </Link>
                <div className="text-xs text-muted-foreground">
                  {pullRequest.repoFullName} #{pullRequest.prNumber}
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {pullRequest.authorLogin ?? "—"}
              </TableCell>
              <TableCell>
                <PullRequestStatus status={pullRequest.status} />
              </TableCell>
              <TableCell className="text-right text-muted-foreground">
                {formatDistanceToNow(pullRequest.updatedAt, {
                  addSuffix: true,
                })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
