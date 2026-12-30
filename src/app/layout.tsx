import type { Metadata } from "next";
import { Courier_Prime, Space_Grotesk } from "next/font/google";
import { CursorOrbit } from "@/components/cursor-orbit";
import { MountainWireframe } from "@/components/mountain-wireframe";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE_URL } from "@/lib/data";
import "./globals.css";

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = "Naeem Chakera — Computer Engineering";
const description =
  "Portfolio of Naeem Chakera, a Computer Engineering student at Colorado State University building hardware and software with AI agents as teammates.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Naeem Chakera",
    title,
    description,
    images: [
      { url: "/naeem-bike-photo.jpg", width: 1000, height: 1000, alt: "Naeem Chakera" },
    ],
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${courierPrime.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        {/* Sections fade in via JS (reveal.tsx); show them without it too. */}
        <noscript>
          <style>{".reveal{opacity:1;transform:none;filter:none}"}</style>
        </noscript>
      </head>
      <body className="min-h-screen antialiased selection:bg-accent">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MountainWireframe />
          <div className="site-content">{children}</div>
          <CursorOrbit />
        </ThemeProvider>
      </body>
    </html>
  );
}
