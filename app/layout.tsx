import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { UrlSync } from '@/components/url-sync';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'YakuSeguro — Seguro Paramétrico Agrícola ante El Niño Costero',
  description:
    'Seguro paramétrico agrícola para arroz cáscara en Piura: indemnización automática según precipitación calibrada con CHIRPS, contrastada con estaciones SENAMHI y con incentivo actuarial por adaptación hídrica.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-background text-foreground`}>
        <Navbar />
        <Suspense fallback={null}>
          <UrlSync />
        </Suspense>
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-card py-4 text-center text-xs text-muted-foreground">
          <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>YakuSeguro — Seguro Paramétrico Agrícola Calibrado (Piura, Perú)</span>
            <span className="text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Calibración empírica preliminar · 45 temporadas CHIRPS
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
