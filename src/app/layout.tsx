import Footer from "@/components/Footer";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const siteDescription =
  "Portfolio of Sohail Nawaz, an AI Architect and Full-Stack Developer building production-ready AI agents and full-stack platforms with Next.js, FastAPI, PostgreSQL, and custom CSS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-custom-css-topaz-eta.vercel.app"),
  title: "Sohail Nawaz | AI Architect & Full-Stack Developer",
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sohail Nawaz | AI Architect & Full-Stack Developer",
    description: siteDescription,
    url: "/",
    siteName: "Sohail Nawaz Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Sohail Nawaz | AI Architect & Full-Stack Developer",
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
      <body className={inter.className}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
