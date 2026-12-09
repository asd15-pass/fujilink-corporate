import Link from "next/link";
import { TagChips } from "@/components/TagChips";
import { WorkThumb } from "@/components/ui";
import { navProps, type WorksNav } from "@/lib/works-nav";
import { CATEGORIES, INDUSTRIES, WORK_TAGS, type Work } from "@/lib/site";

const PER_PAGE = 12;

export type WorksQuery = { cat: string[]; ind: string[]; tag: string[] };

type Group = { key: keyof WorksQuery; label: string; note: string; badge: string; tags: readonly string[] };

const GROUPS: Group[] = [
  { key: "cat", label: "カテゴリ", note: "サービス内容", badge: "#ec8aa3", tags: CATEGORIES },
  { key: "ind", label: "業種", note: "お店・施設の種類", badge: "#f08a4b", tags: INDUSTRIES },
  { key: "tag", label: "タグ", note: "施工内容", badge: "#00b8ee", tags: WORK_TAGS },
];

const chipCls = {
  cat: (on: boolean) => `inline-flex h-[30px] items-center rounded-lg px-3 [--chip-on:#ec8aa3] ${on ? "[--chip-bg:#ec8aa3] [--chip-fg:#fff] [--chip-bd:#ec8aa3]" : "[--chip-bg:#fce6ec] [--chip-hover-bg:#f9d0dc] [--chip-fg:#7d3a4e] [--chip-bd:#f5bfcd]"}`,
  ind: (on: boolean) => `inline-flex h-[30px] items-center rounded-lg px-3 [--chip-on:#f08a4b] ${on ? "[--chip-bg:#f08a4b] [--chip-fg:#fff] [--chip-bd:#f08a4b]" : "[--chip-bg:#fdeadb] [--chip-hover-bg:#fad3b5] [--chip-fg:#7a3f12] [--chip-bd:#f6c9a5]"}`,
  tag: (on: boolean) => `rounded-full px-2.5 [--chip-on:#00b8ee] ${on ? "[--chip-bg:#00b8ee] [--chip-fg:#fff] [--chip-bd:#00b8ee]" : "[--chip-bg:#fff] [--chip-hover-bg:#dcf4fc] [--chip-fg:var(--color-ink)] [--chip-bd:var(--color-line-2)]"}`,
};

export function worksHref(q: WorksQuery, page = 1) {
  const sp = new URLSearchParams();
  for (const k of ["cat", "ind", "tag"] as const) if (q[k].length) sp.set(k, q[k].join(","));
  if (page > 1) sp.set("page", String(page));
  const s = sp.toString();
  return s ? `/works/?${s}` : "/works/";
}

export function WorksView({ works, q, page, nav }: { works: Work[]; q: WorksQuery; page: number; nav?: WorksNav }) {
  const filtered = works.filter(w =>
    (!q.cat.length || w.categories.some(c => q.cat.includes(c))) &&
    (!q.ind.length || q.ind.includes(w.industry)) && (!q.tag.length || q.tag.some(t => w.tags.includes(t))));
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(Math.max(1, page), pages);
  const shown = filtered.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  const toggle = (k: keyof WorksQuery, v: string): WorksQuery => ({ ...q, [k]: q[k].includes(v) ? [] : [v] });

  const counts = new Map<string, number>();
  for (const w of works) for (const t of w.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  const tagItems = WORK_TAGS
    .map((t, i) => ({ t, i, n: counts.get(t) ?? 0 }))
    .filter(x => x.n > 0 || q.tag.includes(x.t))
    .sort((a, b) => b.n - a.n || a.i - b.i)
    .map(({ t, n }) => {
      const on = q.tag.includes(t);
      return { label: t, href: worksHref(toggle("tag", t)), on, className: chipCls.tag(on), primary: n >= 2 };
    });

  const pager: { label: string; page: number; on?: boolean; aria?: string }[] = [];
  if (cur > 1) pager.push({ label: "‹", page: cur - 1, aria: "前のページ" });
  for (let i = 1; i <= pages; i++) pager.push({ label: String(i), page: i, on: i === cur });
  if (cur < pages) pager.push({ label: "›", page: cur + 1, aria: "次のページ" });

  return (
    <>
      <div className="flex flex-col rounded-[20px] border-2 border-line bg-white p-[clamp(18px,2.4vw,28px)]">
        {GROUPS.map((g, gi) => {
          const rowCls = `flex flex-col gap-x-4 gap-y-2.5 md:flex-row md:items-start ${gi ? "border-t border-dashed border-line-2 pt-4" : ""} ${g.key === "tag" ? "" : "pb-4"}`;
          const header = (
            <div key="header" className="flex shrink-0 flex-row items-center gap-2 md:w-[88px] md:flex-col md:items-start md:gap-1 md:pt-1">
              <span className="whitespace-nowrap rounded px-2 py-0.5 text-xs font-bold text-white" style={{ background: g.badge }}>{g.label}</span>
              <span className="whitespace-nowrap text-[11px] leading-snug text-label">{g.note}</span>
            </div>
          );
          if (g.key === "tag") return <TagChips key={g.key} items={tagItems} header={header} rowClassName={rowCls} nav={nav} />;
          return (
            <div key={g.key} className={rowCls}>
              {header}
              <div className="flex flex-1 flex-wrap gap-2">
                {g.tags.map(t => {
                  const on = q[g.key].includes(t);
                  return (
                    <Link
                      key={t}
                      {...navProps(worksHref(toggle(g.key, t)), nav)}
                      aria-pressed={on}
                      className={`chip border-[1.5px] text-[13px] font-bold ${chipCls[g.key](on)}`}
                    >
                      {t}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 text-[13px] text-sub">
          <span>
            全{works.length}件中 <b className="text-[15px] text-navy">{filtered.length}件（{filtered.length ? `${(cur - 1) * PER_PAGE + 1}〜${(cur - 1) * PER_PAGE + shown.length}` : 0}件目）</b> を表示
          </span>
          <Link {...navProps(worksHref({ cat: [], ind: [], tag: [] }), nav)} className="border-b border-current font-bold text-sub">条件をクリア</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        {shown.map(w => (
          <Link key={w.id} href={`/works/${w.id}`} className="group flex flex-col overflow-hidden rounded-[20px] border-2 border-line bg-white text-ink">
            <WorkThumb photo={w.mainPhoto} alt={w.title} />
            <div className="flex flex-col gap-2 p-3 pb-3.5 md:px-5 md:pb-[22px] md:pt-[18px]">
              <p className="text-sm font-bold leading-normal md:text-[17px]">{w.title}</p>
              <div className="flex flex-wrap gap-1.5">
                {w.categories.map(c => (
                  <span key={c} className="rounded-md border border-[#f5bfcd] bg-[#fce6ec] px-2 py-0.5 text-[11px] font-bold text-[#7d3a4e]">{c}</span>
                ))}
                <span className="rounded-md border border-[#f6c9a5] bg-[#fdeadb] px-2 py-0.5 text-[11px] font-bold text-[#7a3f12]">{w.industry}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {pages > 1 && (
        <nav aria-label="ページ送り" className="flex justify-center gap-2">
          {pager.map(p => (
            <Link
              key={p.label}
              {...navProps(worksHref(q, p.page), nav, true)}
              aria-label={p.aria}
              aria-current={p.on ? "page" : undefined}
              className={`chip grid size-[42px] place-items-center rounded-full border-[1.5px] font-en text-[15px] font-bold [--chip-on:var(--color-navy)] ${p.on ? "[--chip-bg:var(--color-navy)] [--chip-fg:#fff] [--chip-bd:var(--color-navy)]" : "[--chip-bg:#fff] [--chip-hover-bg:#f1f2f4] [--chip-fg:var(--color-ink)] [--chip-bd:var(--color-num)]"}`}
            >
              {p.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
