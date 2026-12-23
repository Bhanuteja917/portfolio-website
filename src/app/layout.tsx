import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Both fonts are SIL OFL variable fonts, self-hosted so builds need no network.
const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhanu — Software Engineer",
  description:
    "Software engineer building cloud platforms, slick interfaces, and the wiring in between.",
  icons: { icon: "/assets/monogram.svg" },
};

export const viewport: Viewport = { themeColor: "#EFEAF7" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} density-roomy`}>
      <body>{children}</body>
    </html>
  );
}
