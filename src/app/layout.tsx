import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://omniintelli.ai"
  ),
  title: {
    default: "OmniIntelli — Where people and AI work together",
    template: "%s | OmniIntelli",
  },
  description:
    "OmniIntelli is the bridge between people and intelligent technology. We research how people and technology work together, build the software that delivers it, and help organisations adopt it safely.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#050914] selection:bg-[#0B5FFF] selection:text-white">
        {children}
      </body>
    </html>
  );
}
