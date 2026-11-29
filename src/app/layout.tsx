import type { Metadata } from "next";
import "./globals.css";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "Bond Escape | Curated New Zealand Journeys & Private Expeditions",
  description:
    "Set forth on a private, tailor-made luxury escape across New Zealand's South Island — alpine sanctuaries, coastal fiords, and bespoke itineraries.",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0B0E14] text-[#F8FAFC] font-sans antialiased selection:bg-[#C5A059] selection:text-[#0B0E14]">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
