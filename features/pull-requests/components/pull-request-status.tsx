import {
  statusBadge,
  type statusBadgeClass,
} from "@/features/dashboard/lib/status-style";

const STATUS_TONES: Record<string, keyof typeof statusBadgeClass> = {
  pending: "neutral",
  processing: "info",
  reviewed: "success",
  rate_limited: "warning",
};

export function PullRequestStatus({ status }: { status: string }) {
  return (
    <span className={statusBadge(STATUS_TONES[status] ?? "neutral")}>
      {status.replace("_", " ")}
    </span>
  );
}
