import type { Metadata } from "next";
import { Share_Tech_Mono, VT323 } from "next/font/google";
import "./globals.css";
import Scanlines from "@/components/ui/Scanlines";

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share-tech-mono",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  title: "(´・ω・`) Shobon",
  description: "しょぼーん — a shrine to the most melancholic emoticon on the internet",
  openGraph: {
    title: "(´・ω・`) Shobon",
    description: "しょぼーん — the spirit of quiet sadness",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${shareTechMono.variable} ${vt323.variable}`}
    >
      <body className="bg-bbs-bg text-bbs-text font-mono antialiased">
        <Scanlines />
        {children}
      </body>
    </html>
  );
}
