import { getUserInstallationId } from "@/features/github/server/installation";
import { prisma } from "@/lib/db";

const LIST_LIMIT = 50;

/** The user's latest pull requests, or null when the GitHub App isn't connected. */
export async function getPullRequests(userId: string) {
  const installationId = await getUserInstallationId(userId);

  if (!installationId) {
    return null;
  }

  return prisma.pullRequest.findMany({
    where: { installationId },
    orderBy: { updatedAt: "desc" },
    take: LIST_LIMIT,
  });
}

/** One pull request, only if it belongs to the user's installation. */
export async function getPullRequest(userId: string, id: string) {
  const installationId = await getUserInstallationId(userId);

  if (!installationId) {
    return null;
  }

  return prisma.pullRequest.findFirst({ where: { id, installationId } });
}
