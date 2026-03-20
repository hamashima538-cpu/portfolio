import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Business Lab | Web制作・学習中のフリーランス",
  description:
    "Next.js / Tailwind でポートフォリオ・LP 制作。小規模案件から。AI×Web は準備中。案件相談は X（Twitter）の DM から。",
  openGraph: {
    title: "Portfolio | Web制作・フリーランス",
    description:
      "モダンなWeb制作と学習中のスキルで小さく始めるサポート。ご相談は X の DM から。",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJp.variable} font-sans antialiased`}>
        <div className="relative z-[1]">{children}</div>
      </body>
    </html>
  );
}
