"use client";

import { useSearchParams } from "next/navigation";
import { WorksView, type WorksQuery } from "@/components/WorksView";
import { type WorksNav } from "@/lib/works-nav";
import { BASE_PATH } from "@/lib/paths";
import { type Work } from "@/lib/site";

// Next 16.2's router ignores links back to the bare /works/ when the page was opened with a query string, so in-page filtering updates the URL directly.
const nav: WorksNav = (href, scrollToTop) => {
  window.history.pushState(null, "", `${BASE_PATH}${href}`);
  if (scrollToTop) window.scrollTo(0, 0);
};

const one = (v: string | null) => (v ? v.split(",").filter(Boolean).slice(0, 1) : []);

export function WorksBrowser({ works }: { works: Work[] }) {
  const sp = useSearchParams();
  const q: WorksQuery = { cat: one(sp.get("cat")), ind: one(sp.get("ind")), tag: one(sp.get("tag")) };
  const page = Number(sp.get("page")) || 1;
  return <WorksView works={works} q={q} page={page} nav={nav} />;
}
