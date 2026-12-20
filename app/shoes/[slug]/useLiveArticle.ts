"use client";

import { useEffect, useState } from "react";

import { PublicApiError, publicFetch } from "@/lib/public-client";
import type { ArticleDetail } from "@/lib/types";

type Built = Omit<ArticleDetail, "related">;
export type LiveState = "checking" | "live" | "offline" | "gone";

/**
 * The page is static (built ahead of time); stock, prices and "still on the website?" can change between builds.
 * Fetch them fresh on every visit. Until the answer arrives the built data shows; if the API can't be reached the
 * built data stays (checkout re-checks everything on the server). "gone" = removed from the website since the build.
 */
export function useLiveArticle(built: Built, path: string): { a: Built; state: LiveState } {
  const [live, setLive] = useState<{ a: Built; state: LiveState }>({ a: built, state: "checking" });
  useEffect(() => {
    let alive = true;
    publicFetch<ArticleDetail>(`/api/public/articles/${encodeURIComponent(path)}/`)
      .then(({ related: _related, ...fresh }) => {
        if (alive) setLive({ a: fresh, state: "live" });
      })
      .catch((e: unknown) => {
        if (alive) setLive({ a: built, state: e instanceof PublicApiError && e.status === 404 ? "gone" : "offline" });
      });
    return () => {
      alive = false;
    };
  }, [built, path]);
  return live;
}
