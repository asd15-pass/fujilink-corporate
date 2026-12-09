"use client";

import { useSearchParams } from "next/navigation";
import { WorksView, type WorksQuery } from "@/components/WorksView";
import { type Work } from "@/lib/site";

const one = (v: string | null) => (v ? v.split(",").filter(Boolean).slice(0, 1) : []);

export function WorksBrowser({ works }: { works: Work[] }) {
  const sp = useSearchParams();
  const q: WorksQuery = { cat: one(sp.get("cat")), ind: one(sp.get("ind")), tag: one(sp.get("tag")) };
  const page = Number(sp.get("page")) || 1;
  return <WorksView works={works} q={q} page={page} />;
}
