import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import { ThemeScript } from "@/features/landing/theme/theme-script";
import { config } from "@/lib/config";

import "@/styles/globals.css";
import "@/styles/print.css";

/**
 * The typeface is loaded through next/font, so that no request leaves the browser of
 * the visitor for it (FR-017 and the decision of no third party script).
 */
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Calzada App - Administración de privadas y edificios departamentales",
    template: "%s | Calzada App"
  },
  description:
    "Calzada App reúne en un solo lugar la administración de cuotas, el comité de vecinos y los residentes de cada privada y cada edificio departamental de México.",
  applicationName: config.productName,
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: config.productName,
    title: "Calzada App - Administración de privadas y edificios departamentales",
    description:
      "Administra tu privada con orden y en un solo lugar: cuotas, comité de vecinos y residentes."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
