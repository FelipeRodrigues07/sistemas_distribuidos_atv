import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Login - SD Ciclo 01',
  description: 'Tela de login simples para Sistemas Distribuídos',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
