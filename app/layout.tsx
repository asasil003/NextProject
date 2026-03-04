import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Creative Studio | Design & Development Agency',
  description:
    'Transform your vision into reality with our award-winning design and development team. Specializing in UI/UX design, web development, branding, and digital marketing.',
  keywords:
    'design agency, web design, web development, UI/UX, branding, digital marketing',
  authors: [{ name: 'Creative Studio' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://creative-studio.com',
    title: 'Creative Studio | Design & Development Agency',
    description: 'Transform your vision into reality with our award-winning team',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Creative Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creative Studio | Design & Development Agency',
    description: 'Transform your vision into reality with our award-winning team',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
