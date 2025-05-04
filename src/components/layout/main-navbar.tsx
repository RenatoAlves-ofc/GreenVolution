'use client';

import * as React from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Moon, Sun, Menu, Leaf } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '#introduction', label: 'Introdução Geral' },
  { href: '#plant-groups', label: 'Grupos Vegetais' },
  { href: '#evolution', label: 'Evolução' }, // Re-added Evolution link
  { href: '#curiosities', label: 'Curiosidades' },
  { href: '#games', label: 'Jogos Interativos' },
  { href: '#chatbot', label: 'Chatbot Educativo' },
];

export function MainNavbar() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>('#introduction'); // Default to introduction

    // Effect to track active section on scroll
  React.useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0) {
             setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-80px 0px -40% 0px', // Adjusted rootMargin to trigger earlier/later
        threshold: 0, // Trigger as soon as the element enters the viewport
      }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);


  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300 hover:shadow-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary hover:text-accent transition-colors duration-300 group">
          <Leaf className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-[15deg]" />
          <span className="font-display">GreenVolution.bio</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                  "text-sm font-medium transition-colors duration-200 relative py-1",
                  activeSection === item.href
                      ? "text-primary after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-primary after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
                      : "text-foreground/80 hover:text-primary after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-primary after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
              )}
              onClick={(e) => scrollToSection(item.href, e)}
              aria-current={activeSection === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center">
           <ThemeToggle />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-accent/10 rounded-full transition-colors">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background p-0">
              <div className="flex flex-col h-full">
                 <div className="p-6 border-b">
                    <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary" onClick={() => setIsSheetOpen(false)}>
                       <Leaf className="h-6 w-6 text-primary" />
                       <span className="font-display">GreenVolution.bio</span>
                    </Link>
                 </div>
                <nav className="flex flex-col space-y-1 p-4 flex-grow">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                       className={cn(
                          "text-base font-medium rounded-md px-4 py-2 transition-colors duration-200",
                           activeSection === item.href ? "bg-accent/10 text-accent font-semibold" : "text-foreground hover:bg-muted/50 hover:text-primary"
                       )}
                      onClick={(e) => {
                        setIsSheetOpen(false);
                        scrollToSection(item.href, e);
                      }}
                       aria-current={activeSection === item.href ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                 {/* Optional: Footer inside sheet */}
                 {/* <div className="p-4 border-t mt-auto">
                     <ThemeToggle />
                 </div> */}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/10 transition-colors duration-300">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme('light')} className={cn("cursor-pointer hover:bg-muted/50", theme === 'light' && 'font-semibold text-primary')}>
          Claro
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')} className={cn("cursor-pointer hover:bg-muted/50", theme === 'dark' && 'font-semibold text-primary')}>
          Escuro
        </DropdownMenuItem>
        {/* Removed System theme option */}
        {/* <DropdownMenuItem onClick={() => setTheme('system')} className={cn("cursor-pointer hover:bg-muted/50", theme === 'system' && 'font-semibold text-primary')}>
          Sistema
        </DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


// Helper function for smooth scrolling with offset - Exported
export const scrollToSection = (id: string, event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
  if (event) {
    event.preventDefault();
  }
  const element = document.querySelector(id);
  if (element) {
     const navbarHeight = document.querySelector('nav')?.offsetHeight || 64; // Use 64 as a fallback
     const elementPosition = element.getBoundingClientRect().top + window.scrollY;
     const offsetPosition = elementPosition - navbarHeight - 24; // Add 24px padding below navbar

     window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
     });

      // Optional: Update URL hash without triggering full navigation (improves accessibility and bookmarking)
      // Be cautious if this causes issues with the active section highlighting
      // history.pushState(null, '', id);

  }
};
