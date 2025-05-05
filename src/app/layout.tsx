
import type { Metadata } from 'next';
import { Inter, Poppins, Playfair_Display, JetBrains_Mono, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { MainNavbar } from '@/components/layout/main-navbar'; // Ensure MainNavbar is imported if used globally here
import { Footer } from '@/components/layout/footer'; // Ensure Footer is imported if used globally here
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
  title: 'GreenVolution.bio - Explore o Mundo das Plantas',
  description: 'Um site educacional dedicado ao estudo dos principais grupos vegetais: briófitas, pteridófitas, gimnospermas e angiospermas.',
  keywords: 'plantas, botânica, briófitas, pteridófitas, gimnospermas, angiospermas, evolução das plantas, educação, biologia, greenvolution',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning={true} // Add suppressHydrationWarning here
        className={cn(
          inter.variable,
          poppins.variable,
          playfairDisplay.variable,
          jetbrainsMono.variable,
          ibmPlexMono.variable,
          'antialiased font-sans'
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          {/* If MainNavbar and Footer are part of every page, place them here */}
          {/* <MainNavbar /> */}
          <div className="flex flex-col min-h-screen">
             <main className="flex-grow">{children}</main>
             {/* <Footer /> */}
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
