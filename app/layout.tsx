import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components/layout";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "NEXA DIGITAL - Digital Experiences That Drive Growth",
    template: "%s | NEXA DIGITAL"
  },
  description: "Premium digital agency specializing in web development, UI/UX design, mobile apps, and digital strategy. Transform your business with cutting-edge digital solutions.",
  keywords: ["digital agency", "web development", "mobile apps", "UI/UX design", "digital strategy", "e-commerce", "cloud solutions"],
  authors: [{ name: "NEXA DIGITAL" }],
  creator: "NEXA DIGITAL",
  publisher: "NEXA DIGITAL",
  metadataBase: new URL("https://nexadigital.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexadigital.com",
    siteName: "NEXA DIGITAL",
    title: "NEXA DIGITAL - Digital Experiences That Drive Growth",
    description: "Premium digital agency specializing in web development, UI/UX design, mobile apps, and digital strategy.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NEXA DIGITAL"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXA DIGITAL - Digital Experiences That Drive Growth",
    description: "Premium digital agency specializing in web development, UI/UX design, mobile apps, and digital strategy.",
    images: ["/og-image.jpg"],
    creator: "@nexadigital"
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
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
