import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "D-TUL | Certainty at scale.",
  description: "Automated compliance intelligence and precision screening engines for the regulations that matter.",
};

import { Header } from "@/components/Header";
import { Footer, ConsentBanner } from "@/components/Footer";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { AuthProvider } from "@/components/AuthProvider";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} antialiased selection:bg-brand-crimson selection:text-white`}
      >
        <AuthProvider>
          <AnalyticsProvider />
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
          <ConsentBanner />
        </AuthProvider>
      </body>
    </html>
  );
}

