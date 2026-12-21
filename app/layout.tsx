import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components/layout";
import { SITE_URL } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NEXA DIGITAL — Focused Digital Development Studio",
    template: "%s | NEXA DIGITAL",
  },
  description:
    "Focused digital development studio building business websites, landing pages, custom web applications, API & payment integrations, and ongoing website maintenance.",
  keywords: [
    "digital development studio",
    "business website development",
    "landing page development",
    "custom web applications",
    "API integration",
    "payment integration",
    "website maintenance",
    "Next.js development",
  ],
  authors: [{ name: "NEXA DIGITAL" }],
  creator: "NEXA DIGITAL",
  publisher: "NEXA DIGITAL",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "NEXA DIGITAL",
    title: "NEXA DIGITAL — Focused Digital Development Studio",
    description:
      "Business websites, landing pages, custom web applications, API & payment integrations, and ongoing maintenance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXA DIGITAL — Focused Digital Development Studio",
    description:
      "Business websites, landing pages, custom web applications, API & payment integrations, and ongoing maintenance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
