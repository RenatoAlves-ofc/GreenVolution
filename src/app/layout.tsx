import type { Metadata } from 'next';
import { Inter, Poppins, Playfair_Display, JetBrains_Mono, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

// Font definitions
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'], // Include necessary weights
  variable: '--font-poppins',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'], // Include necessary weights
  variable: '--font-ibm-plex-mono',
});

export const metadata: Metadata = {
  title: 'GreenVolution.bio - Explore the World of Plants',
  description: 'An educational website dedicated to the study of major plant groups: bryophytes, pteridophytes, gymnosperms, and angiosperms.',
  keywords: 'plants, botany, bryophytes, pteridophytes, gymnosperms, angiosperms, plant evolution, education, biology, greenvolution',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          poppins.variable,
          playfairDisplay.variable,
          jetbrainsMono.variable,
          ibmPlexMono.variable,
          'antialiased font-sans' // Use 'font-sans' which maps to Inter via Tailwind config potentially, or explicitly use 'font-inter'
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Base layout structure can go here if needed, e.g., header, footer */}
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
