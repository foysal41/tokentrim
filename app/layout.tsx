import type { Metadata, Viewport } from "next";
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
  title: "TokenTrim by Meterline — LLM Cost Optimizer",
  description: "Cut your LLM API bill by up to 70% in 60 seconds. Deterministic optimization across 6 levers: model downgrade, prompt caching, batch API, smart routing, and Meterline discount.",
  keywords: ["LLM cost optimization", "token optimization", "API cost reduction", "GPT-4o pricing", "Claude pricing", "Gemini pricing"],
  authors: [{ name: "Meterline" }],
  openGraph: {
    title: "TokenTrim by Meterline — LLM Cost Optimizer",
    description: "Cut your LLM API bill by up to 70% with deterministic optimization.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}