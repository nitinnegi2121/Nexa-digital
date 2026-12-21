import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with NEXA DIGITAL. We're here to answer your questions and discuss your next digital project. Email, phone, or send us a message.",
  openGraph: {
    title: "Contact Us | NEXA DIGITAL",
    description: "Get in touch with NEXA DIGITAL. We're here to answer your questions and discuss your next digital project.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
