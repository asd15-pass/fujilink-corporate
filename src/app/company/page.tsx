import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { asset } from "@/lib/paths";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = { title: "会社概要" };

const PROFILE: [string, React.ReactNode][] = [
  ["会社名", "株式会社FUJI LINK"],
  [
    "所在地",
    <div key="addr" className="flex flex-col gap-2.5">
      <div>
        <p className="text-xs font-bold text-label">本社</p>
        <p>{COMPANY.zip} {COMPANY.address}</p>
      </div>
      <div>
        <p className="text-xs font-bold text-label">営業事務所</p>
        <p>{COMPANY.salesOffice.zip} {COMPANY.salesOffice.address}</p>
      </div>
    </div>,
  ],
  ["設立", "2022年10月"],
  ["代表者", "藤田 稜"],
  ["資本金", "300万円"],
  ["事業内容", "内外装工事／看板・サイン／店舗ディスプレイ／設計／イベント企画・提案／施工・修繕"],
  ["許認可・登録", "［建設業許可番号など。要確認］"],
];

const MESSAGE = [
  "はじめまして。株式会社FUJI LINK 代表の藤田 稜です。",
  "社名の「LINK」には、人と人、お店と街、そしてお客様と私たちをつなぐ存在でありたい、という想いを込めています。",
  "私たちの仕事は、看板や内装、販促ツールといった「お店の見せ方」をつくることです。けれど本当にお届けしたいのは、モノそのものよりも、そのお店に人が集まり、にぎわいが生まれる瞬間だと考えています。",
  "社内には営業と設計が在籍し、製作・施工は信頼できる協力会社の皆さまと一つのチームになって進めています。埼玉県草加市を拠点に、いまでは全国のお客様とお仕事をご一緒できるようになりました。「またフジリンクに頼みたい」と言っていただけることが、私たちの何よりの誇りです。いただいた一つのご縁を次のご縁へとつなぎながら、これからも街に彩りを、人につながりを届けてまいります。",
];

export default function CompanyPage() {
  return (
    <>
      <PageHero en="COMPANY" title="会社概要" lead={"埼玉県草加市から、全国のお店づくりへ。\n株式会社FUJI LINKの会社情報とアクセスをご案内します。"} />
      <Container className="flex flex-col gap-7 py-[clamp(48px,6vw,96px)]">
        <SectionHeading en="MESSAGE" small>代表挨拶</SectionHeading>
        <div className="flex flex-col items-start gap-[clamp(24px,4vw,56px)] md:flex-row">
          <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[20px] md:w-80">
            <Image
              src={asset("/company/ceo.webp")}
              alt="代表取締役 藤田 稜"
              fill
              sizes="(min-width: 768px) 320px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
            <p className="text-[clamp(20px,2.2vw,26px)] font-bold leading-[1.6] text-navy">人と人、お店と街を<span className="inline-block">「リンク(つなぐ)」</span>する会社として。</p>
            {MESSAGE.map(t => (
              <p key={t} className="text-[15px] leading-loose text-sub">{t}</p>
            ))}
            <p className="flex flex-col gap-0.5 self-end text-right">
              <span className="text-[13px] text-sub">株式会社FUJI LINK 代表取締役</span>
              <span className="text-lg font-bold">藤田 稜</span>
            </p>
          </div>
        </div>
      </Container>
      <div className="bg-beige">
        <Container className="flex flex-col gap-7 py-[clamp(56px,7vw,96px)]">
          <SectionHeading en="PROFILE" small>会社概要</SectionHeading>
          <dl className="overflow-hidden rounded-[20px] border-2 border-line bg-white">
            {PROFILE.map(([k, v], i) => (
              <div key={k} className={`grid grid-cols-[110px_1fr] md:grid-cols-[240px_1fr] ${i ? "border-t border-line" : ""}`}>
                <dt className="bg-[#fffbea] px-[22px] py-[18px] text-sm font-bold text-sub">{k}</dt>
                <dd className="px-[22px] py-[18px] text-sm leading-[1.8]">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
      <Container className="flex flex-col gap-7 py-[clamp(56px,7vw,96px)]">
        <SectionHeading en="ACCESS" small>アクセス</SectionHeading>
        <iframe
          title={`${COMPANY.name}の地図`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.address)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full rounded-[20px] border-0 md:aspect-[16/6]"
        />
        <div className="flex flex-col gap-1 text-sm leading-[1.8] text-sub">
          <p>{COMPANY.zip} {COMPANY.address}</p>
          <p className="mt-2 font-bold text-ink">【電車・バスでお越しの場合】</p>
          <p>東武スカイツリーライン「新田（しんでん）」駅 東口よりバスで約5分、「草加高校入口」バス停下車 徒歩4分。</p>
        </div>
      </Container>
    </>
  );
}
