import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

// ─── Font Setup ───────────────────────────────────────────────
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

// ─── SEO Metadata ─────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Mohamed Bediwe — Full Stack Developer",
  description:
    "Facing a broken app? Missed deadline? Bad hire? Call Mohamed. MERN Stack specialist. Ships fast, debugs faster. Results guaranteed or your money back — oh wait, I'm free.",
  keywords: ["Full Stack Developer", "MERN", "React", "Node.js", "MongoDB"],
  authors: [{ name: "Mohamed Bediwe" }],
  openGraph: {
    title: "Better Call Mohamed.",
    description:
      "You need a Full Stack Developer. You need someone who ships. You need someone who doesn't make excuses. You need Mohamed Bediwe. Call now. Lines are open.",
    url: "https://mohamed-bediwe.vercel.app",
    siteName: "Mohamed Bediwe Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Better Call Mohamed.",
    description:
      "MERN Stack Developer. Fast. Reliable. Suspiciously good. — Mohamed Bediwe",
  },
};

// ─── Root Layout ──────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${barlowCondensed.variable}`}>
      <body className="font-body bg-dark text-white antialiased">
        <Navbar /> 
        {children}
      </body>
    </html>
  );
}