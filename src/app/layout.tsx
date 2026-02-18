import type {Metadata} from 'next';
import './globals.css';
import PasswordGate from '@/components/password-gate';

export const metadata: Metadata = {
  title: 'Birth Certificate Portal',
  description: 'Official Birth Certificate Registration and Retrieval System',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <PasswordGate>
          {children}
        </PasswordGate>
      </body>
    </html>
  );
}
