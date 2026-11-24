import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, VT323 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";

const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fontMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
// Pixel fallback; the custom pixel font in /public/fonts/nightshift.ttf (see globals.css) wins when present
const fontPixel = VT323({ subsets: ["latin"], weight: "400", variable: "--font-pixel", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#09060f" },
  ],
};

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} | Backend & API Architecture Specialist`,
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} ${fontPixel.variable}`}
    >
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors duration-300 dark:bg-[#09060f] dark:text-slate-100">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <div className="relative flex min-h-screen flex-col bg-slate-50 dark:bg-[#09060f]">
            <Navbar />
            <div className="flex-1">{children}</div>
            {/* Night-shift CRT overlay: scanlines, film grain and vignette (dark mode only) */}
            <div aria-hidden="true" className="crt-overlay pointer-events-none fixed inset-0 z-[60] hidden dark:block" />
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
