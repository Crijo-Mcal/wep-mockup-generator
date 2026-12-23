import type {Metadata} from "next";
import {Bricolage_Grotesque, Geist, Geist_Mono} from "next/font/google";
import {Header} from "@/components/header";
import "./globals.css";
import ResultsProvider from "@/components/result";

// next/font downloads each font at build time and serves it from our own server.
// `variable` exposes the font as a CSS variable; globals.css maps those variables
// to Tailwind's font-display, font-sans and font-mono.
// All three are variable fonts, so one file covers every weight the design uses.

// Display: the name and headlines (design weights 500, 600, 700)
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Body and interface (design weights 400, 500, 600)
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// URLs, input text, small labels (design weights 400, 500)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Web Mockup Generator",
  description:
    "Paste a deployed project link and download device mockups of it as PNG.",
};

export default function RootLayout({children}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* The header is the same on every screen, so it lives in the root layout */}
        <ResultsProvider>
          <Header />
          {children}
        </ResultsProvider>
      </body>
    </html>
  );
}
