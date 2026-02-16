import "./globals.css";
import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { HiveProvider } from "@/context/HiveContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://globalbookbees.com"),

  title: {
    default: "Global Book Bees | Buy Books Online in India",
    template: "%s | Global Book Bees",
  },

  description:
    "Shop Fiction, Non-Fiction, Bestsellers, Science Kits, Children's Books, Comics & DIY Kits online with fast delivery across India.",

  keywords: [
    "buy books online india",
    "online bookstore india",
    "fiction books india",
    "non fiction books",
    "science kits for kids",
    "childrens books online",
    "comics online india",
    "DIY kits india",
  ],

  openGraph: {
    title: "Global Book Bees | Buy Books Online in India",
    description:
      "Premium Online Bookstore with curated collections and fast delivery.",
    url: "https://globalbookbees.com",
    siteName: "Global Book Bees",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Global Book Bees | Buy Books Online in India",
    description:
      "Premium Online Bookstore with curated collections and fast delivery.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },

  alternates: {
    canonical: "https://globalbookbees.com",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#e8e9e8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="text-gray-900 antialiased min-h-screen bg-[#e8e9e8] flex flex-col">
        <HiveProvider>
          {/* Header */}
          <Header />

          {/* Main Content */}
          <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 sm:px-6 lg:px-8">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </HiveProvider>
      </body>
    </html>
  );
}
