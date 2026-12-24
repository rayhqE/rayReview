"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The server doesn't know the saved theme, so assume dark until mounted.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <AnimatedThemeToggler
      theme={mounted && resolvedTheme === "light" ? "light" : "dark"}
      onThemeChange={setTheme}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/5 transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 dark:bg-white/10 dark:hover:bg-white/20 [&_svg]:size-4"
    />
  );
}
