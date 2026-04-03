import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://ar4-tech.com"),
  title: {
    default: `${company.name} | EV conversion & training`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  openGraph: {
    title: `${company.name} | EV conversion & training`,
    description: company.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
