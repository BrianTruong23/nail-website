import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Luxe Nails & Spa - Premium Nail Salon",
  description: "Experience luxury nail care and spa services in a relaxing atmosphere. Expert nail technicians, premium products, and exceptional service.",
  keywords: "nail salon, manicure, pedicure, spa, nail art, gel nails",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
