import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"] });

export const metadata: Metadata = {
  title: "ناي | منطق. فن. أمن.",
  description: "فريق تطوير وتصميم يقدم تجارب رقمية فاخرة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark scroll-smooth">
      <body className={`${cairo.className} bg-obsidian text-white antialiased`}>
        <div className="mesh-bg" />
        <div className="noise-overlay" />
        <main className="relative z-10 flex min-h-screen flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
