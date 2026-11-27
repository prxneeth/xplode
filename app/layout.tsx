import type { Metadata, Viewport } from "next";
import { Manrope, Oxanium } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/lib/site";

const display = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Xplode Creative Labs – Branding & Digital Marketing Agency Hyderabad",
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Xplode Creative Labs – Branding & Digital Marketing Agency Hyderabad",
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#040603",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`}>
      <body>
        {/* Without JavaScript the intro loader could never dismiss itself. */}
        <noscript>
          <style>{`#preloader{display:none}`}</style>
        </noscript>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
