import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CapitalBase – Join the waitlist',
  description: 'Join the waitlist. We’ll email you the demo link.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
