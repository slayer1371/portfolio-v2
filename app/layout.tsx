import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mrinal Sharma | Full Stack & AI Engineer",
  description: "Portfolio of Mrinal Sharma - Software Engineer specializing in Full Stack, AI, and Scalable Architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${plusJakarta.className} ${jetbrainsMono.variable} antialiased selection:bg-banana selection:text-black cursor-none`}
        suppressHydrationWarning
      >
        <SmoothScroll />
        <CustomCursor />
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
