import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { Suspense } from "react";
import { CardSpotlightController } from "@/components/interactive/CardSpotlightController";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { siteContent } from "@/data/siteContent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteContent.site.name,
    template: "%s | CloudBridge",
  },
  description:
    siteContent.site.description,
  openGraph: {
    title: siteContent.site.name,
    description:
      siteContent.site.description,
    type: "website",
    locale: "en_US",
    siteName: siteContent.site.name,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      id="top"
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full bg-bg text-text font-sans">
        <SmoothScrollProvider>
          <CardSpotlightController />
          <div className="flex min-h-full flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Suspense fallback={<footer className="h-20 border-t border-white/10 bg-black" />}>
              <Footer />
            </Suspense>
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
