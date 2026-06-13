import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "HaqAI — Your Citizen Rights Assistant for Pakistan",
  description:
    "AI-powered civic guidance for Pakistani citizens. Know your rights, find the right authority, and generate complaints — in simple language.",
  keywords: [
    "Pakistan",
    "citizen rights",
    "complaints",
    "NADRA",
    "passport",
    "labour rights",
    "civic tech",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Header />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
