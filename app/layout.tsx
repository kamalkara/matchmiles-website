import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gomatchmiles.com"),
  title: {
    default: "MatchMiles Experiences | Sports & Travel",
    template: "%s | MatchMiles Experiences",
  },
  description: "Premium international cricket, tennis, safari and Southern Africa travel experiences.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MatchMiles Experiences",
    description: "Follow the Game. Discover the World.",
    url: "https://gomatchmiles.com",
    siteName: "MatchMiles Experiences",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
