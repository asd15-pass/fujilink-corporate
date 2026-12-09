import type { Metadata } from "next";
import Image from "next/image";
import { ReasonIcon } from "@/components/ReasonIcon";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { VoiceSlider } from "@/components/VoiceSlider";
import { asset } from "@/lib/paths";
import { REASONS, WORKS } from "@/lib/site";

export const metadata: Metadata = { title: "選ばれる理由" };

const NUMBERS = [
  { v: "1,000", u: "件以上", t: "年間案件実績" },
  { v: "47", u: "都道府県", t: "対応実績" },
  { v: "80", u: "%", t: "リピート率" },
];

type Voice = {
  workId: string;
  badge: string;
  rating: number;
  photos: [string, string][];
  qa: [string, string][];
};

const VOICES: Voice[] = [
  {
    workId: "1",
    badge: "パーテーション工事",
    rating: 5,
    photos: [
      ["/works/001-main.webp", "すりガラス調のパーテーションで仕切った会議室"],
      ["/works/001-sub1.webp", "給湯室に設置したロールカーテン"],
      ["/works/001-sub2.webp", "新たに造作したドア"],
    ],
    qa: [
      ["ご依頼内容", "オフィス移転に伴う、会議室のパーテーション工事・新規ドア造作"],
      ["依頼前のお困りごと", "オフィスの移転にあたり、限られたスペースの中でプライバシーを確保しつつ、明るく開放感のある会議室や執務エリアをどのように区切るか悩んでいました。"],
      ["FUJI LINKを選んだ決め手", "こちらの要望を丁寧にヒアリングしてくださり、レイアウトやデザイン（すりガラス調のパーテーションやフロアデザインなど）について、機能性と見栄えを両立した的確なご提案をいただけたことです。価格面やスケジュールの柔軟さも決め手となりました。"],
      ["良かった点", "問い合わせや打合せ時の対応がとてもスピーディで丁寧でした。仕上がりも非常に綺麗で、すりガラスパーテーションのおかげで採光を保ちながらシックで清潔感のある空間になり、社内・来客ともに大変評判が良いです。細かい収まり部分まで綺麗に仕上げていただき感謝しております。"],
      ["どんな方におすすめしたいか", "オフィスの新規開設や移転を検討されている企業様、デザイン性と機能性の両方をこだわりたい方、親身に相談に乗ってくれる施工業者をお探しの方に強くオススメしたいです。"],
    ],
  },
  {
    workId: "2",
    badge: "店舗外装工事",
    rating: 5,
    photos: [
      ["/works/002-sub3.webp", "Your Gymの突き出しフラッグ看板"],
      ["/works/002-sub2.webp", "ベランダに取り付けた特注の金属器具"],
      ["/works/002-sub1.webp", "窓シートを施工したビル外観"],
    ],
    qa: [
      ["ご依頼内容", "店舗外装工事：窓装飾、外看板の提案&設置"],
      ["依頼前のお困りごと", "テナントルールもあり、どのような装飾が出来るか困っていた"],
      ["FUJI LINKを選んだ決め手", "予算、条件も含めて出来る限りの内容を考えて頂けたこと。"],
      ["良かった点", "外装に関して、求めていたご提案を条件内で頂けた点。やり取り〜施工に至るまでも特に不満点は無かった。"],
      ["どんな方におすすめしたいか", "内装や外装に関して、やりたいイメージはあるが実際どのようにしたら良いかわからずに考えている方。"],
    ],
  },
  {
    workId: "5",
    badge: "ブース装飾",
    rating: 5,
    photos: [
      ["/works/005-main.webp", "シート装飾を施工した展示会ブースの全景"],
      ["/works/005-sub1.webp", "ブース壁面のシート装飾"],
      ["/works/005-sub2.webp", "受付カウンターのシート装飾"],
    ],
    qa: [
      ["ご依頼内容", "エンドユーザー様の展示会出展に伴う、ブース装飾。"],
      ["依頼前のお困りごと", "デザインは弊社でも行えるのですが、施工ができる会社の伝手がなかった為、困っておりました。"],
      ["FUJI LINKを選んだ決め手", "こちらの不明な点や、エンドユーザー様が求めている点を汲み取ってくれ、施工〜撤去まで一貫して対応頂ける点。"],
      ["良かった点", "お打ち合わせから、全体の予算やできる事・できない事など、全面的にサポートしてくれた為、安心してお任せする事ができた点です。"],
      ["どんな方におすすめしたいか", "展示会に限らず、設計から一貫してサービス提供されているそうなので、こんな事できますか？の漠然とした相談にも乗ってくれるので、困ったらぜひ一度相談してみて下さい。"],
    ],
  },
  {
    workId: "6",
    badge: "看板制作・設置",
    rating: 5,
    photos: [
      ["/works/006-sub1.webp", "GLOVE CAMP463のLEDチャンネル文字看板"],
      ["/works/006-sub3.webp", "店舗に設置した袖看板"],
      ["/works/006-main.webp", "看板を設置した店舗の外観"],
    ],
    qa: [
      ["ご依頼内容", "電飾看板・袖看板の制作と設置"],
      ["依頼前のお困りごと", "新規店舗のため、意匠と視認性のある看板を設置したかった。"],
      ["FUJI LINKを選んだ決め手", "知り合いにご紹介頂き、依頼致しました。"],
      ["良かった点", "丁寧に確認しながら施工して頂けました。"],
    ],
  },
  {
    workId: "7",
    badge: "内装工事",
    rating: 5,
    photos: [
      ["/works/007-main.webp", "ブルーのアクセントクロスを取り入れたオフィス"],
      ["/works/007-sub1.webp", "木目調の柱が並ぶオフィスの内装"],
      ["/works/007-sub3.webp", "地下の倉庫兼自社工場の内装"],
    ],
    qa: [
      ["ご依頼内容", "内装工事一式\n※図面やパースのご依頼も致しました。"],
      ["依頼前のお困りごと", "内装工事をしてもらう業者や職人はいるが、図面やパースまで一式で受けてくれる業者がなかった。"],
      ["FUJI LINKを選んだ決め手", "対応の早さや、大手の店舗会社での工事実績"],
      ["良かった点", "対応のスピードが良く、夜間での打ち合わせも対応頂いた。"],
      ["どんな方におすすめしたいか", "店舗開業の方などで一社完結したいお客様はオープンの広告チラシやメニュー、看板までサポート頂けるのでオススメしたい。"],
    ],
  },
];

export default function ReasonPage() {
  return (
    <>
      <PageHero en="WHY FUJI LINK" title="選ばれる理由" lead={"大切なお店づくりを、なぜFUJI LINKに任せていただけるのか。\n選ばれ続ける3つの理由と、実際のお客様の声をご紹介します。"} />
      <Container className="grid gap-6 py-[clamp(48px,6vw,96px)] md:grid-cols-3">
        {REASONS.map((r, i) => (
          <article key={r.title} className="flex flex-col overflow-hidden rounded-[20px] border-2 border-line bg-white">
            <div className="h-1.5" style={{ background: r.color }} />
            <div className="flex flex-col gap-3 px-[26px] pb-[30px] pt-7">
              <div className="flex items-center justify-between">
                <div className="grid size-24 place-items-center rounded-full bg-cream">
                  <ReasonIcon index={i} color={r.color} size={64} />
                </div>
                <span className="font-en text-[40px] font-semibold leading-none text-num">0{i + 1}</span>
              </div>
              <h2 className="text-[21px] font-bold">{r.title}</h2>
              <p className="text-[15px] font-bold text-navy">{r.sub}</p>
              <p className="text-sm leading-[1.9] text-sub">{r.body}</p>
            </div>
          </article>
        ))}
      </Container>
      <div className="bg-beige">
        <Container className="flex flex-col gap-8 py-[clamp(56px,7vw,96px)]">
          <SectionHeading en="NUMBERS" small>数字で見るフジリンク</SectionHeading>
          <div className="grid gap-5 md:grid-cols-3">
            {NUMBERS.map(n => (
              <div key={n.t} className="flex flex-col items-center gap-2 rounded-[20px] border-2 border-line bg-white px-5 py-8">
                <p className="flex items-baseline gap-1 text-navy">
                  <span className="font-en text-[clamp(48px,4.4vw,64px)] font-extrabold leading-none">{n.v}</span>
                  <span className="text-xl font-bold">{n.u}</span>
                </p>
                <p className="text-[15px] font-bold">{n.t}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1 text-xs text-sub">
            <p>※ 2026年9月時点</p>
            <p>※ リピート率は2022年10月〜2026年9月の取引実績より</p>
          </div>
        </Container>
      </div>
      <Container className="flex flex-col gap-8 py-[clamp(56px,7vw,96px)]">
        <SectionHeading en="VOICE" small>お客様の声</SectionHeading>
        <VoiceSlider
          label="お客様の声"
          slides={VOICES.map(v => (
            <article key={v.workId} className="flex flex-col gap-[clamp(24px,3vw,40px)] rounded-[20px] border-2 border-line bg-white p-[clamp(20px,3.4vw,40px)] md:flex-row">
              <div className="grid w-full shrink-0 grid-cols-3 gap-2.5 md:w-[360px] md:grid-cols-2 md:self-start">
                <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[20px] md:row-span-1 md:aspect-[4/3]">
                  <Image src={asset(v.photos[0][0])} alt={v.photos[0][1]} fill sizes="(min-width: 768px) 360px, 66vw" className="object-cover" />
                </div>
                {v.photos.slice(1).map(([src, alt]) => (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-2xl">
                    <Image src={asset(src)} alt={alt} fill sizes="(min-width: 768px) 175px, 33vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-3 border-b border-line pb-4">
                  <h3 className="text-[22px] font-bold">{WORKS.find(w => w.id === v.workId)?.title}</h3>
                  <span className="rounded-md border border-[#f6c9a5] bg-[#fdeadb] px-2 py-0.5 text-xs font-bold text-[#7a3f12]">{v.badge}</span>
                  <span className="text-lg leading-none tracking-[.06em] text-yellow" role="img" aria-label={`評価 5段階中${v.rating}`}>{"★".repeat(v.rating)}</span>
                </div>
                <dl>
                  {v.qa.map(([q, a], i) => (
                    <div key={q} className="flex flex-col gap-1.5 py-2">
                      <dt className="flex items-center gap-2.5 text-sm font-bold">
                        <span className="grid size-[22px] shrink-0 place-items-center rounded-full bg-[#00b8ee] font-en text-xs text-white">{i + 1}</span>
                        {q}
                      </dt>
                      <dd className="whitespace-pre-line pl-8 text-[15px] text-sub">{a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        />
      </Container>
    </>
  );
}
