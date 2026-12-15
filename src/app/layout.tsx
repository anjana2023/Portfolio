import type { Metadata, Viewport } from "next";
import "@fontsource/bebas-neue";
import "@fontsource-variable/inter";
import "./globals.css";
import { profile } from "@/content/portfolio";

export const metadata: Metadata = {
  title: `${profile.fullName} · ${profile.role}`,
  description: profile.tagline,
  icons: { icon: profile.avatar, apple: profile.avatar },
  openGraph: { title: profile.fullName, description: profile.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0c0a14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
