import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hillsdale Dental Care — Quality Care You Can Smile About | San Jose, CA",
  description:
    "Family and cosmetic dentistry in San Jose since 1975. Led by Dr. Roge Jacob and Dr. Magdalena Azzarelli. 4.91 stars across 646 reviews. Same-day emergency appointments available.",
  keywords: [
    "San Jose dentist",
    "Hillsdale Dental Care",
    "family dentistry",
    "cosmetic dentistry",
    "dental implants San Jose",
    "teeth whitening San Jose",
  ],
  authors: [{ name: "Hillsdale Dental Care" }],
  openGraph: {
    title: "Hillsdale Dental Care — 50 Years of Trusted Care in San Jose",
    description:
      "Family and cosmetic dentistry in San Jose since 1975. Book your appointment today.",
    type: "website",
    locale: "en_US",
    siteName: "Hillsdale Dental Care",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
