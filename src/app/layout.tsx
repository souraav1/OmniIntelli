import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${roboto.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#161616] selection:bg-[#005eab] selection:text-white">
        {children}
      </body>
    </html>
  );
}
