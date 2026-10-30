import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit, Parisienne } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteSettings } from "@/data/siteSettings";
import { CookieIntroAnimation } from "@/components/CookieIntroAnimation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

const sans = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const script = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-parisienne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteSettings.siteUrl),
  title: {
    default: `${siteSettings.brand} · ${siteSettings.tagline}`,
    template: `%s · ${siteSettings.brand}`,
  },
  description: siteSettings.description,
  openGraph: {
    title: `${siteSettings.brand} · ${siteSettings.tagline}`,
    description: siteSettings.description,
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fff7f4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${sans.variable} ${display.variable} ${script.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-ink">
        <Script id="skip-intro" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("lds-intro")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.skipIntro="1"}catch(e){}`}
        </Script>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <CookieIntroAnimation />
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}
