import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "REUM",
  description: "Rebeldía Estudiantil UTEM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-white text-black">
        <nav className="border-b">
          <div className="max-w-6xl mx-auto px-6 py-4 flex gap-6">
            <Link href="/">Inicio</Link>
            <Link href="/ediciones">Ediciones</Link>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/contacto">Contacto</Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
