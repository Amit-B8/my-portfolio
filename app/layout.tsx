import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amit-portfolio-sandy.vercel.app"),
  title: "Amit Boodhoo | Software Engineer & Full Stack Developer",
  description:
    "Amit Boodhoo's portfolio featuring full-stack development, embedded systems, IoT projects, and Computer Science and Engineering at the University of Iowa.",
  authors: [{ name: "Amit Boodhoo", url: "https://amit-portfolio-sandy.vercel.app/" }],
  creator: "Amit Boodhoo",
  publisher: "Amit Boodhoo",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "APNSx3NDTah6oAtEUytmWixPUBH4cIa3JiKApI_vOsQ",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Amit Boodhoo | Software Engineer & Full Stack Developer",
    description:
      "Amit Boodhoo's portfolio featuring full-stack development, embedded systems, IoT projects, and Computer Science and Engineering at the University of Iowa.",
    url: "https://amit-portfolio-sandy.vercel.app/",
    siteName: "Amit Boodhoo Portfolio",
    images: [
      {
        url: "/PortfolioLogo.png",
        width: 1194,
        height: 835,
        alt: "Amit Boodhoo Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amit Boodhoo | Software Engineer & Full Stack Developer",
    description:
      "Amit Boodhoo's portfolio featuring full-stack development, embedded systems, IoT projects, and Computer Science and Engineering at the University of Iowa.",
    images: ["/PortfolioLogo.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://amit-portfolio-sandy.vercel.app/#website",
      url: "https://amit-portfolio-sandy.vercel.app/",
      name: "Amit Boodhoo Portfolio",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://amit-portfolio-sandy.vercel.app/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://amit-portfolio-sandy.vercel.app/#profilepage",
      url: "https://amit-portfolio-sandy.vercel.app/",
      name: "Amit Boodhoo | Software Engineer & Full Stack Developer",
      isPartOf: {
        "@id": "https://amit-portfolio-sandy.vercel.app/#website",
      },
      mainEntity: {
        "@id": "https://amit-portfolio-sandy.vercel.app/#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://amit-portfolio-sandy.vercel.app/#person",
      name: "Amit Boodhoo",
      url: "https://amit-portfolio-sandy.vercel.app/",
      image: "https://amit-portfolio-sandy.vercel.app/pfp.jpg",
      email: "mailto:aboodhoo@uiowa.edu",
      jobTitle: "Software Engineer & Full Stack Developer",
      description:
        "Full Stack Developer building web applications and hands-on hardware projects with React, Python, and embedded systems.",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "University of Iowa",
      },
      knowsAbout: [
        "Full-Stack Development",
        "Software Development",
        "Embedded Systems",
        "Internet of Things (IoT)",
        "React",
        "Next.js",
        "TypeScript",
        "Python",
        "Java",
        "C++",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Google Cybersecurity Professional Certificate V2",
        url: "https://www.credly.com/badges/3f317c82-ba85-4393-b617-e3e3b9a57b65/linked_in_profile",
      },
      sameAs: [
        "https://github.com/Amit-B8",
        "https://www.linkedin.com/in/amitboodhoo",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
