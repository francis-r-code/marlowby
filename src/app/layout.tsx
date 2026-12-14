import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/globals.css";
import HamburgerMenu from "@/components/HamburgerMenu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://marlowby.vercel.app"),
  title: "Marlowby | Explore Your City, One Box at a Time",
  description:
    "Discover local makers, flavors, and culture through Marlowby's curated city boxes.",
  openGraph: {
    type: "website",
    siteName: "Marlowby",
    title: "Marlowby | Explore Your City, One Box at a Time",
    description:
      "Discover local makers, flavors, and culture through Marlowby's curated city boxes.",
  },
};

const atkinson = localFont({
  src: [
    { path: "../../public/Fonts/Atkinson_Hyperlegible/AtkinsonHyperlegible-Regular.ttf", weight: "400" },
    { path: "../../public/Fonts/Atkinson_Hyperlegible/AtkinsonHyperlegible-Bold.ttf", weight: "700" },
  ],
  display: "optional",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={atkinson.className}>
      <head>
        <link rel="icon" type="image/png" href="/Media/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/Media/favicon.svg" />
        <link rel="shortcut icon" href="/Media/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/Media/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Marlowby" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="m-0 flex min-h-screen flex-col bg-paper text-ink">
        <HamburgerMenu />
        <Navbar />
        <main className="min-h-screen flex-1 [&_h1]:font-serif [&_h2]:font-serif [&_h3]:font-serif">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
