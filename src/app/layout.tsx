import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "NoteCoffee | Premium Artisanal Coffeeshop in Jakarta",
  description: "Experience the art of artisanal brewing in a cozy and modern sanctuary. Best signature latte and fresh pastries in town.",
  keywords: ["coffeeshop", "artisanal coffee", "jakarta cafe", "premium coffee", "cozy workplace"],
  authors: [{ name: "NoteCoffee Team" }],
  openGraph: {
    title: "NoteCoffee | Premium Artisanal Coffeeshop",
    description: "The perfect spot for your daily caffeine ritual.",
    url: "https://notecoffee.id",
    siteName: "NoteCoffee",
    locale: "en_ID",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${raleway.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
