import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/globals.css";
import HamburgerMenu from "@/components/HamburgerMenu";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://marlowby.vercel.app"),
  title: "Marlowby | Explore Your City, One Box at a Time",
  description:
    "Discover local makers, flavors, and culture through Marlowby's sample city boxes.",
  openGraph: {
    type: "website",
    siteName: "Marlowby",
    title: "Marlowby | Explore Your City, One Box at a Time",
    description:
      "Discover local makers, flavors, and culture through Marlowby's sample city boxes.",
  },
};

const atkinson = localFont({
  src: [
    { path: "../../public/Fonts/Atkinson_Hyperlegible/AtkinsonHyperlegible-Regular.ttf", weight: "400" },
    { path: "../../public/Fonts/Atkinson_Hyperlegible/AtkinsonHyperlegible-Bold.ttf", weight: "700" },
  ],
  display: "swap",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={atkinson.className}>
      <body className="m-0 flex flex-col bg-paper text-ink [&_h1]:font-serif [&_h2]:font-serif [&_h3]:font-serif">
        <HamburgerMenu />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
