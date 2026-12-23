import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/site/Nav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { portfolioData } from "@/data/portfolio";

const fontSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fontMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  // Tab titles: "Portfolio - Galih" on the home page, "<page> - Galih" elsewhere (e.g. "MediGo - Galih").
  title: { default: "Portfolio - Galih", template: "%s - Galih" },
  description: portfolioData.personal.role,
  keywords: [
    "Raden Mas Galih Pradityo",
    "Galih Pradityo",
    "Backend Developer",
    "API Architecture",
    "Database Modeling",
    "Software Engineering IPB University",
    "Laravel",
    "FastAPI",
    "PostgreSQL",
    "MongoDB",
  ],
  authors: [{ name: portfolioData.personal.name }],
  openGraph: {
    title: `${portfolioData.personal.name} — Personal Portfolio`,
    description: portfolioData.personal.role,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontMono.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink">
        <Nav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
