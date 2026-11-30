import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { FlowSection } from "@/components/FlowSection";
import { asset } from "@/lib/paths";
import { SERVICES } from "@/lib/site";

export const metadata: Metadata = { title: "事業案内" };

export default function ServicePage() {
  return (
    <>
      <PageHero en="SERVICE" title="事業案内" lead="企画・設計から製作・施工まで、お店づくりに関わる6つの事業をワンストップでお引き受けします。" />
      <div className="flex h-1.5">
        {SERVICES.map(s => <div key={s.slug} className="flex-1" style={{ background: s.color }} />)}
      </div>
      <Container className="flex flex-wrap gap-2.5 pt-[clamp(40px,5vw,64px)]">
        {SERVICES.map(s => (
          <a key={s.slug} href={`#${s.slug}`} className="flex items-center gap-2 rounded-full border border-line-2 bg-white px-4 py-[9px] text-sm font-bold text-ink">
            <span className="size-2.5 rounded-full" style={{ background: s.color }} />
            {s.name}
          </a>
        ))}
      </Container>
      <Container className="flex flex-col gap-[clamp(48px,6vw,72px)] pb-[clamp(64px,8vw,104px)] pt-[clamp(48px,6vw,80px)]">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className={`flex scroll-mt-24 flex-col items-center gap-[clamp(20px,4vw,48px)] rounded-[20px] border-2 bg-white p-[clamp(16px,2.4vw,28px)] ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`} style={{ borderColor: s.color }}>
            <div className="relative w-full min-w-0 md:flex-1">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={asset(`/service/${s.slug}.webp`)}
                  alt={s.name}
                  fill
                  sizes="(min-width: 768px) 520px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-3.5 md:flex-1">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full font-en text-sm font-bold text-white" style={{ background: s.color }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-en text-xs font-bold tracking-[.18em] text-label">{s.en}</span>
              </div>
              <h2 className="text-[clamp(22px,2.2vw,26px)] font-bold text-navy">{s.name}</h2>
              <p className="text-[15px] leading-[1.9] text-sub">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map(it => (
                  <span key={it} className="rounded-md px-2.5 py-[5px] text-xs font-bold text-sub" style={{ background: s.tint }}>{it}</span>
                ))}
              </div>
              <Link href={s.tag ? `/works?tag=${encodeURIComponent(s.tag)}` : "/works"} className="link-tint self-start border-b-[1.5px] pb-[3px] text-sm font-bold text-navy" style={{ "--tint": s.color } as React.CSSProperties}>
                {s.name}の実績を見る →
              </Link>
            </div>
          </section>
        ))}
      </Container>
      <FlowSection />
    </>
  );
}
