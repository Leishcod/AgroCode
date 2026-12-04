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
          <div className="container mx-auto px-4 flex items-center justify-center">
            <span>Proyecto: Seguro Paramétrico Agrícola</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
