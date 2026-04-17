import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Login & Registration',
  description: 'Zod + React Hook Form Authentication',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center relative z-10">
        {children}
      </body>
    </html>
  );
}
