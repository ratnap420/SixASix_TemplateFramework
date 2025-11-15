import type { Metadata } from "next";
import { Inter, Poppins, Outfit } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";
import { ThemeModeScript } from "flowbite-react";
import { ThemeProvider } from "@/core/theme/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AnimeMerch - Katalog Merchandise Jepang Terlengkap",
  description: "Temukan merchandise anime, manga, dan Jepang terbaru dengan kualitas premium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <ThemeModeScript />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} ${outfit.variable} font-sans antialiased bg-white dark:bg-gray-900 transition-colors duration-300`}
      >
        <ThemeProvider initial="default">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}