"use client";

import { Streamdown } from "streamdown";

export function AiReviewMarkdown({ children }: { children: string }) {
  // Images are blocked: the text comes from a model that reads other people's code.
  return (
    <Streamdown mode="static" disallowedElements={["img"]}>
      {children}
    </Streamdown>
  );
}
