import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { CartSidebar } from "@/components/cart/cart-sidebar";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hock Kee Heritage 福气安康 — Medan Pasar",
  description:
    "Hock Kee Heritage 福气安康 — the first heritage concept flagship of the Hock Kee Group at Medan Pasar, Kuala Lumpur. A Nanyang kopitiam tribute to old-school Southeast Asia, with a specially curated menu. Halal certified.",
  openGraph: {
    title: "Hock Kee Heritage 福气安康 — Medan Pasar",
    description:
      "A Taste of Old Kuala Lumpur — Nanyang heritage, curated for Medan Pasar. The first Hock Kee heritage concept flagship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}
