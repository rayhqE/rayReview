import { getGithubApp } from "@/features/github/utils/github-app";

export async function postPrComment(
  installationId: number,
  repoFullName: string,
  prNumber: number,
  body: string,
) {
  const app = getGithubApp();
  const octokit = await app.getInstallationOctokit(installationId);
  const [owner, repo] = repoFullName.split("/");

  // PR conversation comments go through the issues API
  await octokit.request(
    "POST /repos/{owner}/{repo}/issues/{issue_number}/comments",
    { owner, repo, issue_number: prNumber, body },
  );
}
