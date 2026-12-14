import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://handpan-soundworks.com"),
  title: {
    default: "Handpan Soundworks",
    template: "%s · Handpan Soundworks",
  },
  description:
    "Factory-owned handpan manufacturing and long-term supply for studios, educators, and partners.",
  icons: { icon: "/images/logo.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-white font-sans text-ink" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
