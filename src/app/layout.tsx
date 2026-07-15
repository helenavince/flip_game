import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royal Pairs — Neumorphic Memory Matching Game",
  description: "A beautifully designed, tactile, and highly responsive 6x6 Memory Card Matching Game built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
