import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import { HeroButtons } from "@/components/hero-buttons";
import { ThemeToggle } from "@/components/theme-toggle";
import { LineShadowText } from "@/components/ui/line-shadow-text";
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "rayReview · AI reviews for your pull requests",
  description:
    "rayReview reads your GitHub pull requests and comments with bugs, security risks and suggestions.",
};

const GITHUB_REPO_URL = "https://github.com/rayhqE/rayReview";

const STEPS = [
  {
    title: "Install the GitHub App",
    text: "Choose which repositories rayReview can read.",
  },
  {
    title: "Open a pull request",
    text: "A review starts when you open or reopen one, or push new commits.",
  },
  {
    title: "Read the review",
    text: "It arrives as a comment on the pull request.",
  },
];

export default function Home() {
  return (
    <div className={`${manrope.className} flex-1 bg-white text-black dark:bg-black dark:text-white`}>
      <div className="relative flex min-h-svh flex-col overflow-hidden">
        {/* Background glow and circle, faded out at the bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,black_85%,transparent)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_28%_100%,rgb(190_24_60/0.22),transparent_70%),radial-gradient(60%_45%_at_72%_100%,rgb(126_34_206/0.22),transparent_70%)]" />
          <div className="absolute top-[calc(100%-140px)] left-1/2 aspect-square w-[max(75%,700px)] -translate-x-1/2 rounded-full border-t border-fuchsia-400/30 bg-white dark:bg-black shadow-[0_-10px_70px_rgb(192_38_211/0.22),inset_0_24px_50px_-12px_rgb(192_38_211/0.35)]" />
        </div>

        <header className="relative mx-auto flex h-24 w-full max-w-292.5 items-center justify-between px-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-extrabold"
          >
            <Image src="/logo2.svg" alt="" width={36} height={36} />
            rayReview
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-black/5 px-5 py-2.5 text-sm font-bold text-[#ce7719] transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 dark:bg-white/10 dark:hover:bg-white/20"
            >
              Github↗
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main className="relative mx-auto flex max-w-3xl flex-col items-center px-5 pt-16 pb-48 text-center sm:pt-20">
          <h1 className="text-[45px] leading-[1.1] font-extrabold tracking-tight text-balance sm:text-7xl">
            AI first{" "}
            <LineShadowText className="mr-[0.08em] italic" shadowColor="var(--foreground)">
              review
            </LineShadowText>{" "}
            on every pull request.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-black/70 dark:text-white/80 sm:text-lg">
            rayReview reads your GitHub pull requests and comments with bugs,
            security risks and suggestions.
          </p>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <HeroButtons />
          </div>
        </main>
      </div>

      <section className="mx-auto flex max-w-292.5 flex-col items-center px-5 pt-24">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
          See a review happen
        </h2>
        <p className="mt-3 text-sm text-black/60 dark:text-white/70">An example run.</p>
        <Terminal className="dark text-foreground mt-10 max-w-2xl text-left [&_pre]:whitespace-pre-wrap">
          <TypingAnimation>&gt; git push origin feat/login</TypingAnimation>
          <AnimatedSpan className="text-green-500">
            ✔ Pull request opened.
          </AnimatedSpan>
          <AnimatedSpan className="text-green-500">
            ✔ rayReview is reading the changes.
          </AnimatedSpan>
          <AnimatedSpan className="text-red-400">
            ✖ Security: API key committed in config.ts
          </AnimatedSpan>
          <AnimatedSpan className="text-yellow-400">
            ⚠ Bug: missing null check on session.user
          </AnimatedSpan>
          <AnimatedSpan className="text-blue-400">
            ℹ Suggestion: move the query into a helper
          </AnimatedSpan>
          <TypingAnimation className="text-muted-foreground">
            Review posted as a comment on the pull request.
          </TypingAnimation>
        </Terminal>
      </section>

      <section id="how-it-works" className="mx-auto max-w-292.5 px-5 py-24">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
          How it works
        </h2>
        <ol className="mt-12 grid gap-10 text-center md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex flex-col items-center">
              <span className="text-3xl font-extrabold text-[#FF00E5]">
                {index + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-black/60 dark:text-white/70">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
