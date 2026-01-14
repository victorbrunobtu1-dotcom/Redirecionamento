import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Acesso Privado',
  description: 'O acesso é restrito. Se abriu, é porque foi permitido.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-gradient-to-br from-[#0e0e0e] to-[#1b1b1b] text-white">{children}</body>
    </html>
  );
}
