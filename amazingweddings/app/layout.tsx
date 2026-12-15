import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/site";
import { site } from "@/content/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Amazing Weddings | Wedding & Event Planners in Chennai",
    template: "%s | Amazing Weddings",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Amazing Weddings | Celebrations with heart",
    description: site.description,
    url: "/",
    images: [
      { url: "/images/indian-wedding.jpg", alt: "Indian bridal portrait" },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
