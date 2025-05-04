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
  { href: '#introduction', label: 'Introdução' }, // Shortened label
  { href: '#plant-groups', label: 'Grupos Vegetais' },
  { href: '#evolution', label: 'Evolução' },
  { href: '#curiosities', label: 'Curiosidades' },
  { href: '#games', label: 'Jogos' }, // Shortened label
  { href: '#chatbot', label: 'Chatbot' }, // Shortened label
];

export function MainNavbar() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>('#introduction');
  const [navbarHeight, setNavbarHeight] = React.useState(64); // Default height
  const navRef = React.useRef<HTMLElement>(null);

  // Update navbar height state
  React.useEffect(() => {
    if (navRef.current) {
      setNavbarHeight(navRef.current.offsetHeight);
    }
    const handleResize = () => {
      if (navRef.current) {
        setNavbarHeight(navRef.current.offsetHeight);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  // Effect to track active section on scroll
  React.useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.1) { // Require a bit more intersection
             setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: `-${navbarHeight + 24}px 0px -40% 0px`, // Dynamic rootMargin based on navbar height + offset
        threshold: 0.1, // Trigger when 10% is visible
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
  }, [navbarHeight]); // Rerun observer setup if navbar height changes


  return (
    <nav
        ref={navRef} // Add ref to the nav element
        className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur-lg supports-[backdrop-filter]:bg-background/70 transition-shadow duration-300 hover:shadow-md" // Enhanced backdrop blur and hover shadow
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-primary hover:text-accent transition-colors duration-300 group"> {/* Slightly increased gap */}
          <Leaf className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-[18deg] group-hover:scale-110" /> {/* Enhanced hover effect */}
          <span className="font-display tracking-tight">GreenVolution.bio</span> {/* Added tracking */}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-5 lg:space-x-7"> {/* Increased spacing */}
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                  "text-sm font-medium transition-colors duration-200 relative py-1.5", // Increased py
                  "after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-center after:scale-x-0 after:bg-primary after:transition-transform after:duration-300", // Centered underline animation
                  activeSection === item.href
                      ? "text-primary after:scale-x-100" // Active state
                      : "text-foreground/70 hover:text-primary hover:after:scale-x-100" // Hover state
              )}
              onClick={(e) => scrollToSection(item.href, e, navbarHeight)} // Pass navbarHeight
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
              <Button variant="ghost" size="icon" className="ml-2 hover:bg-accent/10 rounded-full transition-colors"> {/* Added ml-2 */}
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px] bg-background p-0 flex flex-col"> {/* Adjusted width, added flex-col */}
               <div className="p-6 border-b">
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary" onClick={() => setIsSheetOpen(false)}>
                     <Leaf className="h-6 w-6 text-primary" />
                     <span className="font-display tracking-tight">GreenVolution.bio</span>
                  </Link>
               </div>
              <nav className="flex-grow space-y-2 p-4"> {/* Added flex-grow, adjusted space-y */}
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                     className={cn(
                        "block text-base font-medium rounded-md px-4 py-2.5 transition-colors duration-200", // Use block, increased py
                         activeSection === item.href ? "bg-accent/10 text-accent font-semibold" : "text-foreground hover:bg-muted hover:text-primary" // Use muted for hover bg
                     )}
                    onClick={(e) => {
                      setIsSheetOpen(false);
                      scrollToSection(item.href, e, navbarHeight); // Pass navbarHeight
                    }}
                     aria-current={activeSection === item.href ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
               {/* Footer inside sheet */}
               <div className="p-4 border-t mt-auto text-center text-xs text-muted-foreground">
                   © {new Date().getFullYear()} GreenVolution.bio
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
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/10 transition-colors duration-300 focus-visible:ring-1 focus-visible:ring-ring"> {/* Added focus ring */}
          <Sun className="h-[1.3rem] w-[1.3rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" /> {/* Slightly larger icon */}
          <Moon className="absolute h-[1.3rem] w-[1.3rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" /> {/* Slightly larger icon */}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme('light')} className={cn("cursor-pointer", theme === 'light' && 'font-semibold text-primary bg-muted/50')}>
          Claro
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')} className={cn("cursor-pointer", theme === 'dark' && 'font-semibold text-primary bg-muted/50')}>
          Escuro
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


// Helper function for smooth scrolling with offset - Updated to accept navbarHeight
export const scrollToSection = (
    id: string,
    event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    navbarHeight: number = 64 // Provide default height
) => {
  if (event) {
    event.preventDefault();
  }
  // Ensure the selector is valid, especially for '#introduction'
  const validId = id.startsWith('#') ? id : `#${id}`;
  try {
    const element = document.querySelector(validId);
    if (element) {
       const elementPosition = element.getBoundingClientRect().top + window.scrollY;
       const offsetPosition = elementPosition - navbarHeight - 24; // Add 24px padding below navbar

       window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
       });

       // Optional: Update URL hash without full navigation (improves accessibility)
       // Debounce or throttle this if it causes performance issues with the observer
       // history.pushState(null, '', validId);

    } else {
        console.warn(`Scroll target element not found for id: ${validId}`);
    }
  } catch (e) {
      console.error(`Invalid selector for scroll target: ${validId}`, e);
  }
};