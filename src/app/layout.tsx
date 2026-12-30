import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";
import { brand } from "@/data/demo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sonnyagent30-beep.github.io"),
  title: {
    default: `${brand.productLine} — prototype`,
    template: `%s · ${brand.productLine}`,
  },
  description:
    "A front-end prototype of a manufacturing operating system — production, quotes, stores, dispatch and people in one workspace. Concept demo with fictional data.",
  applicationName: brand.productLine,
  // basePath is not applied to absolute icon paths, so it is spelled out.
  // Matches `basePath` in next.config.mjs.
  icons: { icon: "/kiln-os-prototype/favicon.svg" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: `${brand.productLine} — prototype`,
    description: brand.prototypeNote,
  },
};

export const viewport: Viewport = {
  themeColor: "#14161a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
