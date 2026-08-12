import type { Metadata, Viewport } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Campus Companion — Digital Services for Students",
  description:
    "Affordable portfolios, CVs, presentations, assignments and university project services for students.",
  keywords: [
    "student portfolio",
    "assignment formatting",
    "presentation slides",
    "university project support",
    "Bangladesh student services",
    "Campus Companion",
  ],
  authors: [{ name: "Campus Companion" }],
  openGraph: {
    title: "Campus Companion — Digital Services for Students",
    description:
      "Affordable portfolios, CVs, presentations, assignments and university project services for students.",
    url: "https://campuscompanion.site",
    siteName: "Campus Companion",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Companion — Digital Services for Students",
    description:
      "Affordable portfolios, CVs, presentations, assignments and university project services for students.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${hindSiliguri.variable} dark scroll-smooth`}>
      <body className="min-h-screen bg-[#09090b] text-[#f4f4f5] antialiased selection:bg-emerald-500/30 selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
