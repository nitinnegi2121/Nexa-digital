import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NEXA DIGITAL about business websites, landing pages, custom web applications, API integrations, or website maintenance.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | NEXA DIGITAL",
    description:
      "Send a project inquiry to NEXA DIGITAL for websites, landing pages, custom web apps, integrations, or maintenance.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
