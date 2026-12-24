import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Ali Benrami | Software Engineer",
  description:
    "UT Dallas computer science student focused on backend systems, cloud infrastructure, applied AI, and embedded devices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="pt-12">{children}</main>
      </body>
    </html>
  );
}
