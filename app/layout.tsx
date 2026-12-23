import type { Metadata } from "next";
import { BIZ_UDPGothic, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DaisySidebar } from "./posts/(components)/daisySidebar";
import { Container } from "./posts/(components)/container";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const FontBIZUDP = BIZ_UDPGothic({
  variable: "--font-biz-udp-gothic",
  subsets: ["latin"],
  weight: ["400"],
});

const fontSans = `${FontBIZUDP.variable} ${geistSans.variable} ${geistMono.variable} `;

export const metadata: Metadata = {
  title: "さいこうのメモ帳",
  description: "メモ帳兼何かほざくブログ的適当いい感じのWebサイトだよ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-9582853007951073" />
      </head>
      <body className={`${fontSans} antialiased`}>
        <Container>{children}</Container>
      </body>
    </html>
  );
}
