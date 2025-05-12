import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/header"; 
import Footer from "../components/footer";

export const metadata: Metadata = {
  title: "BSLABS - 118F",
  description:
    "A modern platform for showcasing and managing campaigns, built with Next.js and Strapi. Designed for efficiency, scalability, and an intuitive user experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-aeonik pl-23 pr-23 pt-18">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
