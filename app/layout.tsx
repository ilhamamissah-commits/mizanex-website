import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mizanex — The Intelligence Layer Powering the Circular Economy",
  description:
    "Mizanex is the AI infrastructure layer that converts waste into verified financial assets: packaging intelligence, carbon markets, digital product passports, and ESG verification, unified into one operating system for the circular economy.",
  metadataBase: new URL("https://mizanex.com"),
  openGraph: {
    title: "Mizanex — The Intelligence Layer Powering the Circular Economy",
    description: "We transform waste into verified financial assets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body bg-void text-paper antialiased selection:bg-signal-blue selection:text-void`}
      >
        {children}
      </body>
    </html>
  );
}
