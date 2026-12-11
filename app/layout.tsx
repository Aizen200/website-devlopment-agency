import type { Metadata } from "next";
import { Antonio, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AXIS STUDIO — Web Engineering & Digital Agency",
  description:
    "High-craft website development agency engineering fast Next.js platforms, headless ecommerce, motion systems, and scalable design architecture.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${antonio.variable} ${ibmPlexSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0f0f0f] text-[#dbdbd7] axis-text selection:bg-[#d4ff00] selection:text-[#0f0f0f]">
        <SmoothScroll>
          <div className="relative min-h-screen flex flex-col">
            <Navbar />
            <main className="relative z-10 flex-1 bg-[#0f0f0f]">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
