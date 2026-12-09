"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { navProps, type WorksNav } from "@/lib/works-nav";

export type TagChip = { label: string; href: string; on: boolean; className: string; primary: boolean };

const ROWS_H = 68;

export function TagChips({ items, header, rowClassName, nav }: { items: TagChip[]; header: React.ReactNode; rowClassName: string; nav?: WorksNav }) {
  const [open, setOpen] = useState(() => items.some(t => t.on && !t.primary));
  const box = useRef<HTMLDivElement>(null);
  const shown = open ? items : items.filter(t => t.primary);
  const hasMore = items.length > items.filter(t => t.primary).length;

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const sync = () => {
      for (const c of Array.from(el.children) as HTMLElement[]) {
        const clipped = !open && c.offsetTop >= ROWS_H;
        c.inert = clipped;
        if (clipped && c.getAttribute("aria-pressed") === "true") setOpen(true);
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, shown.length]);

  return (
    <>
      <div className={rowClassName}>
        {header}
        <div
          ref={box}
          id="work-tags"
          className={`relative flex flex-1 flex-wrap gap-2 ${open ? "" : "max-h-[68px] overflow-hidden"}`}
        >
          {shown.map(t => (
            <Link
              key={t.label}
              {...navProps(t.href, nav)}
              aria-pressed={t.on}
              className={`chip inline-flex h-[30px] items-center border-[1.5px] text-[13px] font-bold ${t.className}`}
            >
              # {t.label}
            </Link>
          ))}
        </div>
      </div>
      <div className={`flex justify-center border-t border-line ${hasMore ? "mt-7" : "mt-6"}`}>
        {hasMore && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls="work-tags"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? "タグを閉じる" : "タグをすべて表示"}
            className="chip -mt-[15px] grid h-[30px] w-14 place-items-center rounded-full border-[1.5px] [--chip-bg:#fff] [--chip-bd:var(--color-line-2)] [--chip-fg:var(--color-sub)] [--chip-hover-bg:#dcf4fc] [--chip-on:#00b8ee]"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
              <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </>
  );
}
