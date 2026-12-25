import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const siteTitle = "Sohail Nawaz | AI Architect & Full-Stack Engineer";
const siteDescription =
  "Portfolio of Sohail Nawaz, an AI Architect and Full-Stack Engineer building production AI agents, RAG pipelines, and resilient full-stack products with Next.js, FastAPI, and PostgreSQL.";

export const viewport: Viewport = {
  themeColor: "#0b0e13",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-custom-css-topaz-eta.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Sohail Nawaz Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
