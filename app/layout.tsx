import type { Metadata } from "next";
import Navegacion from "./components/Navegacion";
import { Geist, Geist_Mono, Anton, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "REUM | Rebeldía Estudiantil UTEM",
  description: "Publicación digital de Rebeldía Estudiantil UTEM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${newsreader.variable}`}>
      <body className="bg-white text-black">
        <Navegacion />

        {children}

        <footer className="border-t mt-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 py-10">
            <h3 className="font-bold text-xl">REUM</h3>

            <p className="mt-2 text-gray-600">Rebeldía Estudiantil UTEM</p>

            <a
              href="https://www.instagram.com/difusion.reum/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4"
            >
              @difusion.reum
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
