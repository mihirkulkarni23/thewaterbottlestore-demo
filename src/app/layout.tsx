import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TheWaterBottleStore | Premium BPA-Free Water Bottles Since 2010",
  description: "Shop 15+ premium water bottle brands including Nalgene, EcoVessel, bkr, and more. Family-owned since 2010. Free shipping on orders $50+. 30-day returns.",
  keywords: "water bottles, BPA-free, reusable bottles, Nalgene, EcoVessel, glass bottles, stainless steel bottles, insulated bottles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
