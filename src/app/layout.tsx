import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KiRa | Premium Product Engineering Studio",
  description: "KiRa is a premium product engineering studio. We help startups and companies design, develop, and scale world-class mobile apps, web platforms, and custom software systems.",
  keywords: ["Product Studio", "Software Engineering", "UI/UX Design", "Mobile App Development", "Web Application Development", "KiRa Studio"],
  authors: [{ name: "KiRa Studio" }],
  openGraph: {
    title: "KiRa | Premium Product Engineering Studio",
    description: "We help startups and companies design, develop, and scale world-class digital products with absolute craftsmanship.",
    url: "https://kira-app.dev",
    siteName: "KiRa Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KiRa | Premium Product Engineering Studio",
    description: "Design, build, and scale world-class digital products with KiRa Studio.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "KiRa Studio",
  "image": "https://kira-app.dev/logo.png",
  "description": "Premium product engineering studio specializing in web applications, mobile apps, and custom software design.",
  "url": "https://kira-app.dev",
  "telephone": "",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "US"
  },
  "priceRange": "$$$$"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
