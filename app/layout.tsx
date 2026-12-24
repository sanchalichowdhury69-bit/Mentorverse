
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "MENTORVERSE | Your AI Learning Universe",
  description:
    "Meet your personal AI mentor. Learn, explore, create and grow with intelligent, interactive education.",
  applicationName: "MENTORVERSE",
  keywords: [
    "AI tutor",
    "AI learning",
    "education",
    "personalised learning",
    "MENTORVERSE"
  ],
  icons: {
    icon: "/Mentorverse_%20Learn,%20Grow,%20Achieve.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
