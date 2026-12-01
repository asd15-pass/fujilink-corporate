import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui";

type Step = {
  t: string;
  d: string;
  link?: { href: string; label: string };
};

const FLOW: Step[] = [
  { t: "お問い合わせ", d: "まずはフォームかお電話でお気軽にご相談ください。", link: { href: "/contact", label: "お問い合わせはこちら →" } },
  { t: "ヒアリング・お見積り", d: "ご要望・ご予算・スケジュールをお伺いし、最適なプランとお見積りをご提案します。" },
  { t: "設計・施工", d: "設計から施工まで、一つの窓口で一貫して対応します。進捗は随時ご報告しながら進めるのでご安心ください。" },
  { t: "アフターフォロー", d: "施工後の修繕・メンテナンスもお任せください。作って終わりではなく、末永くお店づくりのパートナーとしてお付き合いします。", link: { href: "/works", label: "施工実績を見る →" } },
];

export function FlowSection() {
  return (
    <div className="bg-beige">
      <Container className="section-y flex flex-col gap-8">
        <SectionHeading en="FLOW">ご依頼の流れ</SectionHeading>
        <ol className="grid gap-9 md:grid-cols-4 md:gap-8">
          {FLOW.map((f, i) => (
            <li key={f.t} className="relative flex flex-col gap-2 rounded-[20px] border-2 border-line bg-white px-[22px] pb-6 pt-[22px]">
              <span className="font-en text-[13px] font-bold text-label">STEP {i + 1}</span>
              <span className="text-base font-bold">{f.t}</span>
              <span className="text-sm leading-[1.8] text-sub">{f.d}</span>
              {f.link && (
                <Link href={f.link.href} className="mt-1 self-start border-b-[1.5px] border-current pb-0.5 text-[13px] font-bold text-navy">
                  {f.link.label}
                </Link>
              )}
              {i < FLOW.length - 1 && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 translate-y-2 rotate-90 text-xl leading-none text-navy md:left-full md:top-1/2 md:ml-4 md:-translate-x-1/2 md:-translate-y-1/2 md:rotate-0"
                >
                  ▶
                </span>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}
