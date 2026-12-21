import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore our portfolio of successful digital projects including web applications, mobile apps, e-commerce solutions, and more. Concept designs showcasing our expertise.",
  openGraph: {
    title: "Our Work | NEXA DIGITAL",
    description: "Explore our portfolio of successful digital projects including web applications, mobile apps, e-commerce solutions, and more.",
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
