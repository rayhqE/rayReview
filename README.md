# rayReview

AI code review for your GitHub pull requests.

**Live:** [ray-review.vercel.app](https://ray-review.vercel.app)

![rayReview landing page](public/thumbnail.png)

rayReview is a web app that gives every pull request a first review. You install its GitHub App on your repositories, and when a pull request is opened or updated, rayReview reads the changes and posts a comment covering bugs, security risks and suggestions. Your team starts from a reviewed diff instead of a blank one.

It does not replace human review. It catches what it can early, so reviewers can spend their time on design and intent.

## Features

- Sign in with GitHub and install the GitHub App on your repositories
- Automatic reviews when a pull request is opened, reopened or updated
- Reviews posted as comments on the pull request
- Review history in the dashboard, with each review rendered as Markdown
- Optional repository sync, so reviews can use the rest of your codebase
- Dashboard to manage the GitHub connection, repositories and subscription
- Free plan with 5 reviews a month, and a Pro plan with unlimited reviews
- Light and dark theme

## How it works

1. GitHub sends a webhook when a pull request is opened, reopened or gets new commits.
2. rayReview verifies the webhook signature, saves the pull request and checks your monthly limit.
3. A background job fetches the changed files and splits the diffs into chunks.
4. The chunks are indexed in Pinecone. If the repository has been synced, related code from it is retrieved too.
5. An AI model writes the review from that context.
6. The review is posted as a comment on the pull request and saved in the database.

Repository sync indexes up to 200 code files per repository, each no larger than 100 KB.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16, React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui, Motion |
| Authentication | Better Auth with GitHub sign-in |
| Database | PostgreSQL with Prisma 7 |
| GitHub integration | GitHub App with Octokit |
| Background jobs | Inngest |
| AI reviews | Vercel AI SDK with OpenRouter |
| Code search | Pinecone |
| Payments | Razorpay subscriptions |

## Getting started

### What you need

- Node.js and npm
- A PostgreSQL database
- A GitHub App
- Accounts for OpenRouter, Pinecone and Razorpay
- A tunnel such as ngrok, so GitHub and Razorpay can reach your machine

### 1. Install

```bash
git clone https://github.com/rayhqE/rayReview.git
cd rayReview
npm install
```

### 2. Add environment variables

Create a `.env` file in the project root:

```bash
# Database
DATABASE_URL=

# Authentication
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# GitHub App
GITHUB_APP_ID=
GITHUB_APP_PRIVATE_KEY=
GITHUB_WEBHOOK_SECRET=

# AI and search
OPENROUTER_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX=

# Payments
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_PLAN_ID=
RAZORPAY_WEBHOOK_SECRET=

# Local development only
INNGEST_DEV=1
```

The Pinecone index needs integrated embedding on the `chunk_text` field.

### 3. Set up the GitHub App

| Setting | Value |
|---|---|
| Webhook URL | `https://<your-url>/api/github/webhook` |
| Setup URL | `https://<your-url>/api/github/callback` |
| Sign-in callback URL | `<BETTER_AUTH_URL>/api/auth/callback/github` |
| Repository permissions | Contents: read, Pull requests: read and write |
| Subscribed events | Pull request |

The install link is set in `features/github/utils/github-app.ts`. Change the app name there to match yours.

### 4. Set up Razorpay

Create a subscription plan and put its ID in `RAZORPAY_PLAN_ID`. Add a webhook to `https://<your-url>/api/razorpay/webhook` for these events: `subscription.activated`, `subscription.charged`, `subscription.cancelled`, `subscription.halted` and `subscription.completed`.

### 5. Set up the database

```bash
npx prisma generate
npx prisma migrate deploy --config prisma7.config.ts
```

### 6. Run

```bash
npm run dev
```

In a second terminal, start the Inngest dev server:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Open [http://localhost:3000](http://localhost:3000). If you use a tunnel, add its host to `allowedDevOrigins` in `next.config.ts`.
