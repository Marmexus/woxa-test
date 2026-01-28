import { Providers } from "@/components/Provider";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Woxa Wealth Tracker",
    template: "%s | Woxa Wealth Tracker",
  },
  description: "Track your wealth faster with Woxa Wealth Tracker",
  authors: [{ name: "Nattapong Nantasang" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://woxa.wealth.tracker",
    siteName: "Woxa Wealth Tracker",
    title: "Woxa Wealth Tracker",
    description: "Track your wealth faster with Woxa Wealth Tracker",
    images: [
      {
        url: "/og-image.png", // Change to actual og-image
        width: 1200,
        height: 630,
        alt: "Woxa Wealth Tracker Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Woxa Wealth Tracker",
    description: "Track your wealth faster with Woxa Wealth Tracker",
    images: [
      {
        url: "/og-image.png", // Change to actual og-image
        width: 1200,
        height: 630,
        alt: "Woxa Wealth Tracker Dashboard",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased min-h-screen bg-primary/5`}
      >
        <Providers>{children}</Providers>
        <Toaster richColors closeButton />
      </body>
    </html>
  );
}
