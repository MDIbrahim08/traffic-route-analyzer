import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./apple-design.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TrafficAI - Bangalore Smart City",
  description: "AI-powered congestion analysis for Bangalore's roads",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-black text-[#f5f5f7] antialiased overflow-x-hidden`}>
        <Navbar />
        <main className="relative">
          {children}
        </main>
      </body>
    </html>
  );
}
