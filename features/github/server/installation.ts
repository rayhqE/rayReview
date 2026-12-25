import { getServerSession } from "@/features/auth/actions";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import type { GithubInstallationStatus } from "@/features/dashboard/lib/types";
import { getGithubApp } from "@/features/github/utils/github-app";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { Octokit } from "octokit";
import { auth } from "@/lib/auth";

function getAccountLogin(
  account: { login?: string; slug?: string } | null | undefined,
): string | null {
  if (!account) {
    return null;
  }

  if ("login" in account && account.login) {
    return account.login;
  }

  if (account.slug) {
    return account.slug;
  }

  return null;
}

function buildDisconnectedStatus(): GithubInstallationStatus {
  return { connected: false, accountLogin: null, installedAt: null };
}

export async function getInstallationStatus(userId: string) {
  const installation = await prisma.githubInstallation.findUnique({
    where: {
      userId,
    },
  });

  if (!installation) {
    return buildDisconnectedStatus();
  }

  return {
    connected: true,
    accountLogin: installation.accountLogin,
    installedAt: installation.createdAt.toISOString(),
  };
}

/**
 * Asks GitHub, with the signed-in user's own token, whether they can access this
 * installation. The id in the callback URL can be edited, so it isn't trusted.
 */
export async function userCanAccessInstallation(
  userId: string,
  installationId: number,
) {
  try {
    const account = await prisma.account.findFirst({
      where: { userId, providerId: "github" },
      select: { id: true },
    });

    if (!account) {
      return false;
    }

    const { accessToken } = await auth.api.getAccessToken({
      body: { accountId: account.id },
      headers: await headers(),
    });
    const octokit = new Octokit({ auth: accessToken });
    const installations = await octokit.paginate("GET /user/installations", {
      per_page: 100,
    });

    return installations.some(({ id }) => id === installationId);
  } catch (error) {
    console.error("Could not verify GitHub installation", error);
    return false;
  }
}

export async function saveInstallation(userId: string, installationId: number) {
  const app = getGithubApp();

  const { data } = await app.octokit.request(
    "GET /app/installations/{installation_id}",
    { installation_id: installationId },
  );

  const accountLogin = getAccountLogin(data.account);

  await prisma.githubInstallation.upsert({
    where: { userId },
    create: {
      userId,
      installationId,
      accountLogin,
      accountType: data.target_type ?? null,
    },
    update: {
      installationId,
      accountLogin,
      accountType: data.target_type ?? null,
    },
  });
}

export async function deleteInstallation(userId: string) {
  await prisma.githubInstallation.delete({ where: { userId } });
}

export async function getUserIdByInstallationId(installationId: number) {
  const installation = await prisma.githubInstallation.findFirst({
    where: { installationId },
    select: { userId: true },
  });

  if (!installation) {
    return null;
  }

  return installation.userId;
}

export async function getUserInstallationId(userId: string) {
  const installation = await prisma.githubInstallation.findUnique({
    where: { userId },
    select: { installationId: true },
  });

  if (!installation) {
    return null;
  }

  return installation.installationId;
}

