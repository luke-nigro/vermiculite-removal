import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Expert Vermiculite & Asbestos Removal | Dudley Services",
  description:
    "Certified vermiculite and asbestos removal in Massachusetts. BEST System technology, Mass Save financing available. Free estimates since 1987.",
  keywords:
    "vermiculite removal, asbestos removal, Mass Save, Massachusetts, BEST system",
  robots: "index, follow",
  openGraph: {
    title: "Expert Vermiculite & Asbestos Removal | Dudley Services",
    description:
      "Certified removal with BEST System technology. Mass Save financing available.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a2540",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
