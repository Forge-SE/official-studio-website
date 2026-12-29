import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { FloatingNav } from "./components/loupe/FloatingNav";
import { SiteFooter } from "./components/loupe/SiteFooter";
import { PageTransitionListener } from "./components/loupe/TransitionLink";
import { SITE_URL } from "@/lib/site";

const oscar = localFont({
  variable: "--font-oscar",
  src: [
    { path: "./fonts/oscar-Regular.woff2", weight: "400" },
    { path: "./fonts/oscar-Medium.woff2", weight: "500" },
    { path: "./fonts/oscar-SemiBold.woff2", weight: "600" },
    { path: "./fonts/oscar-Bold.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Loupe Studios | Obsessively built at every layer",
    template: "%s | Loupe Studios",
  },
  description:
    "Loupe is a design engineering studio. We design and build digital products for startups, with the same care on the surface and underneath.",
  openGraph: {
    type: "website",
    siteName: "Loupe Studios",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={oscar.variable}>
      <body>
        <PageTransitionListener />
        <FloatingNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
