import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Softing - Software Landing Page Theme",
  description:
    "A modern, responsive software landing page built for SaaS startups, mobile apps, and technology companies. Stunning design with powerful features.",
  keywords: [
    "software",
    "landing page",
    "SaaS",
    "startup",
    "mobile app",
    "WordPress theme",
    "React",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full w-full scroll-smooth`}>
      <body className="flex min-h-full w-full flex-col antialiased">{children}</body>
    </html>
  );
}
