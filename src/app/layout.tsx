import type { Metadata } from 'next';
import '../app/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'FORJA GYM — Forjá tu mejor versión',
  description: 'Gimnasio de alto rendimiento en Buenos Aires. Entrenamiento personalizado, equipamiento de primer nivel y comunidad que te empuja.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}