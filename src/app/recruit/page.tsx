import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = {
  title: "採用情報",
  description: "株式会社FUJI LINKの採用情報。看板・内装・販促物を提案する法人営業を募集しています。",
};

type Row = [string, React.ReactNode];

const GUIDELINES: { title: string; rows: Row[] }[] = [
  {
    title: "仕事",
    rows: [
      ["職種", "法人営業（店舗の内装・看板・販促物の提案）"],
      ["仕事内容", "お店を運営する企業や広告代理店から、看板・内装・販促物の相談を受けて形にする営業です。現地調査（採寸・写真）から提案・見積、協力会社への発注、施工の立ち会い、納品・請求まで、1つの案件を最初から最後まで担当します。"],
      ["業務の変更の範囲", "会社の定める業務"],
      ["雇用形態", "正社員（期間の定めなし）"],
      ["試用期間", "3ヶ月（期間中の条件は本採用と同じ）"],
    ],
  },
  {
    title: "給与",
    rows: [
      [
        "月給",
        <div key="pay" className="flex flex-col gap-2">
          <p><b className="text-[17px]">33万円</b>（固定残業代4万6,000円／20時間分を含む）</p>
          <p className="rounded-[10px] bg-cream px-4 py-3 text-[13px] text-sub">
            内訳：基本給23万4,000円 ＋ 営業手当5万円 ＋ 固定残業手当4万6,000円（20時間分）<br />
            ※20時間を超える残業代は別途支給
          </p>
        </div>,
      ],
      ["昇給・賞与", "昇給あり／賞与年2回（7月・12月 ※2025年実績）／インセンティブあり"],
      ["交通費", "支給"],
    ],
  },
  {
    title: "時間・休日",
    rows: [
      ["勤務時間", "10:00〜19:00（実働8時間・休憩1時間）"],
      ["残業", "月平均20時間程度"],
      [
        "休日・休暇",
        <div key="off">
          <p className="font-bold">完全週休2日制（土日祝）・年間休日125日</p>
          <p>夏季休暇・年末年始休暇／有給休暇／5日以上の連続休暇を取得可</p>
        </div>,
      ],
    ],
  },
  {
    title: "場所",
    rows: [
      [
        "勤務地",
        <div key="place">
          <p>営業事務所 {COMPANY.salesOffice.zip} {COMPANY.salesOffice.address}</p>
          <p className="text-[13px] text-sub">東武スカイツリーライン 新田駅から徒歩4分</p>
        </div>,
      ],
      ["就業場所の変更の範囲", "変更なし（転勤なし）"],
      ["出張", "全国の現場へ出張あり（月1回以下・案件による）"],
    ],
  },
  {
    title: "待遇",
    rows: [
      ["社会保険", "雇用保険・労災保険・健康保険・厚生年金"],
      ["福利厚生", "提携スポーツジム無料／携帯・PC支給／マイカー通勤可・駐車場あり／直行直帰可／資格取得支援・手当あり"],
      ["受動喫煙対策", "屋内禁煙"],
    ],
  },
  {
    title: "応募",
    rows: [
      ["応募資格", "法人営業または提案営業の経験（業界は問いません）／普通自動車免許（AT限定可）"],
      ["歓迎", "看板・内装・印刷・広告業界の経験／施工管理など現場の段取りの経験"],
      ["選考の流れ", "書類選考 → 面接（1〜2回）→ 内定"],
    ],
  },
];

export default function RecruitPage() {
  return (
    <>
      <PageHero en="RECRUIT" title="採用情報" lead="一緒に街をつくる仲間を募集しています。" />

      <Container className="flex flex-col gap-8 py-[clamp(56px,7vw,96px)]">
        <SectionHeading small>募集要項</SectionHeading>
        <div className="flex flex-col gap-7">
          {GUIDELINES.map(g => (
            <section key={g.title} className="flex flex-col gap-3">
              <h3 className="text-[16px] font-bold text-navy">{g.title}</h3>
              <dl className="overflow-hidden rounded-[20px] border-2 border-line bg-white">
                {g.rows.map(([k, v], i) => (
                  <div key={k} className={`grid grid-cols-1 md:grid-cols-[200px_1fr] ${i ? "border-t border-line" : ""}`}>
                    <dt className="bg-[#fffbea] px-[22px] py-3 text-sm font-bold text-sub md:py-[18px]">{k}</dt>
                    <dd className="px-[22px] py-4 text-sm leading-[1.8] md:py-[18px]">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
