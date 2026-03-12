import type { Metadata } from "next";
import { Abhaya_Libre, Inter } from "next/font/google"; // Импортируем шрифты
import "./globals.css";

// Основной шрифт для текста (санс-сериф)
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Твой шрифт из Figma (сериф)
const abhaya = Abhaya_Libre({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-abhaya"
});

export const metadata: Metadata = {
  title: "MNTN - Your Guide",
  description: "Travel and Hiking guide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${abhaya.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}