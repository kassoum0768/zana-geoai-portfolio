import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zana-geoai-portfolio.vercel.app"),
  title: "Zana Kassoum Koné | Data Scientist & GeoAI Engineer",
  description:
    "Portfolio de Zana Kassoum Koné : Data Science, intelligence artificielle géospatiale et IA générative.",
  openGraph: {
    title: "Zana Kassoum Koné | Data Scientist & GeoAI Engineer",
    description:
      "Data Science, intelligence artificielle géospatiale et IA générative.",
    url: "https://zana-geoai-portfolio.vercel.app",
    siteName: "Zana Kassoum Koné",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/geoai-background.png",
        alt: "Portfolio de Zana Kassoum Koné",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}