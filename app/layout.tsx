import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Mom Raksmey - Cybersecurity & Full-Stack Developer Portfolio | raksmeymom",
  description:
    "Mom Raksmey (raksmeymom) - Cybersecurity & Full-Stack Developer.  View projects, skills, and experience.",
  keywords: [
    "Mom Raksmey",
    "momraksmey",
    "Raksmey",
    "Mom",
    "Cyber security",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
    "Mom Raksmey portfolio",
    "momraksmey portfolio",
  ],
  authors: [{ name: "Mom Raksmey" }],
  creator: "Mom Raksmey",
  publisher: "Mom Raksmey",
  generator: "Next.js",
  applicationName: "Mom Raksmey Portfolio",
  referrer: "origin-when-cross-origin",
  openGraph: {
    title: "Mom Raksmey - ITP & Full-Stack Developer | momraksmey",
    description:
      "Cybersecurity & Full-Stack Developer portfolio. Mom Raksmey (momraksmey) Fronend UX/UI  and modern web development.",
    siteName: "Mom Raksmey Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "./portfolio/src/image/raksmey.png",
        width: 1200,
        height: 630,
        alt: "Mom Raksmey - Cybersecurity & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mom Raksmey - Cybersecurity & Full-Stack Developer | raksmeymom",
    description:
      "Cybersecurity & Full-Stack Developer portfolio. Mom Raksmey (raksmey) -Fronend UX/UI Next.js, React.",
    images: ["/raksmey.png"],
    creator: "@yourtwitter", // Update with your Twitter handle if you have one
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // Next.js will automatically use app/icon.png as the favicon
  verification: {
    google: "dFlqqv_VSfa-potE3N-YKFKmK4PAF585d_6uBEYx1tU",
  },
  alternates: {
    canonical: "https://yourdomain.com", // Update with your actual domain
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mom Raksmey",
    alternateName: ["raksmey", "Raksmey", "Mom"],
    jobTitle: "Cybersecurity & Full-Stack Developer",
    description:
      "Cybersecurity and Full-Stack Developer specializing Fronend UX/UI Reactjs and modern web development.",
    url: "https://yourdomain.com", // Update with your actual domain
    image: "https://yourdomain.com/raksmey.png", // Update with your actual domain
    sameAs: [
      "https://www.linkedin.com/in/mom-raksmey-3b0288389",
      "https://github.com/raksmeymom",
      "https://www.facebook.com/mey.i.503586",
    ],
    knowsAbout: [
      "Cyber",
      "UX/UI",
      "Fronend",
      "React",
      "Larvel",
      "Database",
      "Next.js",
      "HTMl,CSS",
      "Full-Stack Development",
      "ITP",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "The University of Cambodia",
    },
  };

  return (
    <html lang="en">
      <body>
        <Script
          type="application/ld+json"
          id="person-jsonld"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
