import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './global.css';
import { Toaster } from "@/components/ui/toaster";

const bodyFont = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
});

const headlineFont = Space_Grotesk({
  variable: '--font-headline',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'LerniX | Unified Campus Learning and Placement Prep',
  description: 'LerniX combines academics, resources, mentoring, and AI roadmaps into one modern campus platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headlineFont.variable} font-body antialiased min-h-screen`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
