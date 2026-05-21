import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "FINE PACK MACHINES AND MATERIALS | Advanced Packaging Solutions",
  description: "Premium industrial packaging machinery and materials for modern industries. Explore our Continuous Band Sealers, Vacuum Packaging Machines, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased selection:bg-[#03bf49] selection:text-white">
        {children}
      </body>
    </html>
  );
}
