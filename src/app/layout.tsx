import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://projecthoop.jp"),

  title: {
    default: "株式会社プロジェクトホープ",
    template: "%s | 株式会社プロジェクトホープ",
  },

  description:
    "住まいと暮らしのお困りごとをサポートします。",

  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社プロジェクトホープ",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
