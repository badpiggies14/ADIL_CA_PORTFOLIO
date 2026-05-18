import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adil-ca-portfolio.vercel.app"),
  title: "Adil CA - Designer x Developer x Founder",
  description:
    "Full Stack Developer and UI/UX Designer specializing in biotech, AI, and digital health products. Founder of VenoDesign. Available for project-based work.",
  keywords: [
    "UI/UX Designer",
    "Full Stack Developer",
    "Biotech Design",
    "Dashboard UI",
    "Motion Design",
    "Framer Motion",
    "Next.js",
    "VenoDesign",
    "Adil CA",
  ],
  authors: [{ name: "Adil CA", url: "https://www.linkedin.com/in/adilcadev/" }],
  openGraph: {
    type: "website",
    title: "Adil CA - Designer x Developer x Founder",
    description: "Building beautiful, functional products for biotech, AI & digital health.",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adil CA - Designer x Developer x Founder",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetBrains.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
