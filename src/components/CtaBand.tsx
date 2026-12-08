import Link from "next/link";

export function CtaBand() {
  return (
    <div id="cta-band" className="flex flex-col items-center gap-6 bg-navy px-5 py-[clamp(48px,6vw,72px)] text-center text-white">
      <p className="text-[clamp(20px,2.4vw,26px)] font-black">まずはお気軽にご相談ください</p>
      <div className="flex justify-center gap-3">
        <Link href="/contact" className="btn btn-accent whitespace-nowrap rounded-full px-[clamp(20px,2.5vw,36px)] py-[15px] font-bold">
          お問い合わせ
        </Link>
        <Link href="/contact?kind=recruit#form" className="btn btn-yellow whitespace-nowrap rounded-full px-[clamp(20px,2.5vw,36px)] py-[15px] font-bold">
          採用エントリー
        </Link>
      </div>
    </div>
  );
}
