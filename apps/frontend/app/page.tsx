import Footer from "@/components/landing-page/Footer";
import Hero from "@/components/landing-page/Hero";
import Navbar from "@/components/landing-page/Navbar";
import Review from "@/components/landing-page/Review";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grow Your Wealth Faster with Woxa",
  description: "Track your wealth faster with Woxa Wealth Tracker",
  openGraph: {
    title: "Grow Your Wealth Faster with Woxa",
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
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Review />
      </main>
      <Footer />
    </>
  );
}
