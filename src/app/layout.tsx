import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IntroSplash } from "@/components/layout/IntroSplash";
import { site } from "@/content/site";

import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${poppins.variable} antialiased`}
    >
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only rounded-br-sm bg-accent px-4.5 py-3 text-on-accent focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-999"
        >
          Ir al contenido principal
        </a>
        <IntroSplash />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-500 bg-noise opacity-5 mix-blend-overlay"
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
