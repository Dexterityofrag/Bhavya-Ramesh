import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Bhavya Ramesh — Wear your Subversion",
  description:
    "Sculptural artifacts designed to be lived in. Forget the rules of gender; embrace the weight of identity. Handcrafted silver jewellery rooted in mythology, designed for now.",
  keywords: [
    "Bhavya Ramesh",
    "jewellery",
    "silver jewellery",
    "handcrafted",
    "mythology",
    "gender fluid",
    "Indian designer",
  ],
  openGraph: {
    title: "Bhavya Ramesh — Wear your Subversion",
    description:
      "Sculptural artifacts designed to be lived in. Forget the rules of gender; embrace the weight of identity.",
    type: "website",
    locale: "en_IN",
    siteName: "Bhavya Ramesh",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
