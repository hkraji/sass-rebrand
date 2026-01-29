import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { VibeKanbanProvider } from "./components/VibeKanbanProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SaaS Holdings — Permanent Capital for Enduring Software",
  description: "We acquire bootstrapped SaaS companies. $1M–10M ARR. Founder-led. Our holding period is forever.",
  openGraph: {
    title: "SaaS Holdings",
    description: "Permanent capital for enduring software. We acquire and operate bootstrapped SaaS companies indefinitely.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <VibeKanbanProvider />
        {children}
      </body>
    </html>
  );
}
