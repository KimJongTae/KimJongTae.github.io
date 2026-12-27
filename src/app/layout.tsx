import type { Metadata, Viewport } from "next";
import type React from "react";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { RESUME_DATA } from "@/data/resume-data";
import { SITE_URL } from "@/lib/site";

const { name, nameEn, headline } = RESUME_DATA;
const title = `${name} (${nameEn}) 이력서`;

export const metadata: Metadata = {
  title,
  description: headline,
  authors: [{ name }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "profile",
    locale: "ko_KR",
    url: SITE_URL,
    title,
    description: headline,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0c0a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
