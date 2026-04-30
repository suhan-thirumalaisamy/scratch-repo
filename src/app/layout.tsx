import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'News App',
  description: 'A news application with user authentication',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
