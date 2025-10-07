import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-zapf",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-suisse",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shiyun - Solo Developer & Startup Engineer",
  description: "I wrestle with complex systems and ambiguous problems—then pause to reflect on why the code works (or doesn't). Turning uncertainty into results is what I do best.",
  keywords: ["software engineer", "startup", "developer", "blog", "portfolio", "solo developer"],
  authors: [{ name: "Shiyun" }],
  creator: "Shiyun",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shiyun.dev",
    title: "Shiyun - Solo Developer & Startup Engineer",
    description: "I wrestle with complex systems and ambiguous problems—then pause to reflect on why the code works (or doesn't). Turning uncertainty into results is what I do best.",
    siteName: "Shiyun",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shiyun - Solo Developer & Startup Engineer",
    description: "I wrestle with complex systems and ambiguous problems—then pause to reflect on why the code works (or doesn't). Turning uncertainty into results is what I do best.",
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
    <html lang="en" className="dark">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
