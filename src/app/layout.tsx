import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { MobileContactBar } from "@/components/MobileContactBar";
import { IS_PRODUCTION, SITE_URL } from "@/lib/site";
import "./globals.css";

// Zen Maru Gothic cut to the characters the site uses (scripts/subset-fonts.mjs): one file per weight, so the
// page is laid out once when the font arrives rather than once per Google Fonts slice.
const zen = localFont({
  variable: "--font-zen",
  src: [
    { path: "./fonts/zen-maru-400.woff2", weight: "400" },
    { path: "./fonts/zen-maru-500.woff2", weight: "500" },
    { path: "./fonts/zen-maru-700.woff2", weight: "700" },
    { path: "./fonts/zen-maru-900.woff2", weight: "900" },
  ],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const SITE_TITLE = "株式会社FUJI LINK｜街に彩りを、人につながりを。";
const SITE_DESCRIPTION = "内外装工事・看板・店舗ディスプレイ・イベントまで、お店づくりをワンストップで。埼玉県草加市の株式会社FUJI LINK。";
const OGP_IMAGE = { url: `${SITE_URL}/ogp.jpg`, width: 1200, height: 630, alt: "株式会社FUJI LINK" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s｜株式会社FUJI LINK",
  },
  description: SITE_DESCRIPTION,
  ...(IS_PRODUCTION ? {} : { robots: { index: false, follow: false } }),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社FUJI LINK",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OGP_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OGP_IMAGE.url],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" data-scroll-behavior="smooth" className={`${zen.variable} ${montserrat.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <CtaBand />
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
