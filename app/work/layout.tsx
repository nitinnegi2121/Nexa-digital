import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore live software including the VoxScript AI case study alongside clearly labeled concept UI projects by NEXA DIGITAL.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Portfolio & Case Studies | NEXA DIGITAL",
    description:
      "Explore live software including the VoxScript AI case study alongside clearly labeled concept UI projects.",
    url: "/work",
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
