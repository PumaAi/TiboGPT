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
  metadataBase: new URL("https://tibogpt.com"),
  title: "Has Tibo reset Codex usage limits? Probably!",
  description: "The internet's most optimistic Codex usage-limit status page.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Has Tibo reset Codex usage limits? Probably!",
    description: "The internet's most optimistic Codex usage-limit status page.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TiboGPT Codex usage status" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Has Tibo reset Codex usage limits? Probably!",
    description: "The internet's most optimistic Codex usage-limit status page.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
