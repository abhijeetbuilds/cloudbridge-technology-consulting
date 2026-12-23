import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { CardSpotlightController } from "@/components/interactive/CardSpotlightController";
import { Footer } from "@/components/layout/Footer";
import { GoToTopButton } from "@/components/layout/GoToTopButton";
import { Header } from "@/components/layout/Header";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { siteContent } from "@/data/siteContent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteContent.site.name,
    template: "%s | CloudBridge",
  },
  description: siteContent.site.description,
  openGraph: {
    title: siteContent.site.name,
    description: siteContent.site.description,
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
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full bg-white text-[#0f1736] font-sans">
        <SmoothScrollProvider>
          <CardSpotlightController />
          <div className="flex min-h-full flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Suspense fallback={<footer className="h-20 border-t border-[#e2e6f0] bg-white" />}>
              <Footer />
            </Suspense>
          </div>
          <GoToTopButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
