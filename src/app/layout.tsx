import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import "../styles/animations.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yuri Henrique | Graduate Software Developer",

  description:
    "Portfolio of Yuri Henrique, a Computing graduate based in London, showcasing software development projects, technical skills and experience across web, mobile and AI.",

  keywords: [
    "Yuri Henrique",
    "Graduate Software Developer",
    "Junior Software Developer",
    "Software Developer",
    "Computing Graduate",
    "Software Engineering",
    "Web Development",
    "Mobile Development",
    "Artificial Intelligence",
    "London Software Developer",
  ],

  authors: [
    {
      name: "Yuri Henrique",
    },
  ],

  creator: "Yuri Henrique",

  openGraph: {
    title: "Yuri Henrique | Graduate Software Developer",
    description:
      "Portfolio of Yuri Henrique, a Computing graduate based in London, showcasing software development projects, technical skills and experience.",
    type: "website",
    locale: "en_GB",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}