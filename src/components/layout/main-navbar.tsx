
'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, Leaf, Sun, Moon, XCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

const navItems = [
  { href: '#introduction', label: 'Introdução' },
  { href: '#plant-groups', label: 'Grupos Vegetais' },
  { href: '#evolution', label: 'Evolução' },
  { href: '#curiosities', label: 'Curiosidades' },
  { href: '#games', label: 'Jogos' },
  { href: '#chatbot', label: 'Chatbot' },
];

// Theme Toggle Button Component (Simplified for Navbar integration)
function ThemeToggleButton() {
  const [mounted, setMounted] = React.useState(false);
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Render a placeholder button server-side or before mount to avoid hydration mismatch
  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled className="h-8 w-8 sm:h-9 sm:w-9 rounded-full shrink-0">
        <Sun className="h-4 w-4 sm:h-5 sm:w-5" />
         <span className="sr-only">Carregando tema...</span>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={cn(
          "rounded-full h-8 w-8 sm:h-9 sm:w-9 relative overflow-hidden shrink-0", // Consistent size, relative positioning for absolute icons, Added shrink-0
          "hover:bg-accent/10 transition-colors duration-200" // Hover effect
      )}
      aria-label={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
    >
      {/* Animated Sun Icon - Smoother transition */}
       <Sun className={cn(
          "h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem] text-primary absolute transition-all duration-700 ease-out", // Adjusted sm size, Increased duration, eased timing
          theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0' // Animate in/out
       )}/>
       {/* Animated Moon Icon - Smoother transition */}
       <Moon className={cn(
          "h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem] text-primary absolute transition-all duration-700 ease-out", // Adjusted sm size, Increased duration, eased timing
          theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0' // Animate in/out
        )}/>
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}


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
        className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300 hover:shadow-md" // Adjusted background opacity
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary hover:text-accent transition-colors duration-300 group shrink-0"> {/* Added shrink-0 */}
          <Leaf className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-300 group-hover:rotate-[18deg] group-hover:scale-110" /> {/* Responsive icon size */}
          <span className="font-display tracking-tight text-base sm:text-lg">GreenVolution.bio</span> {/* Responsive text size */}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-6"> {/* Adjusted spacing */}
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                  "text-xs lg:text-sm font-medium transition-colors duration-200 relative py-1.5", // Responsive text size
                  "after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-center after:scale-x-0 after:bg-primary after:transition-transform after:duration-300",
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
          {/* Add Theme Toggle Button Here for Desktop */}
          <ThemeToggleButton />
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center">
           {/* Add Theme Toggle Button Next to Menu Trigger */}
           <ThemeToggleButton />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-1 sm:ml-2 hover:bg-accent/10 rounded-full transition-colors h-8 w-8 sm:h-9 sm:w-9 shrink-0"> {/* Responsive size, margin, shrink-0 */}
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" /> {/* Responsive icon size */}
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] max-w-[320px] bg-background p-0 flex flex-col"> {/* Adjusted width and max-width */}
               <div className="p-4 sm:p-6 border-b flex justify-between items-center"> {/* Responsive padding, flex layout */}
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary shrink-0" onClick={() => setIsSheetOpen(false)}> {/* Added shrink-0 */}
                     <Leaf className="h-6 w-6 text-primary" />
                     <span className="font-display tracking-tight">GreenVolution.bio</span>
                  </Link>
                  {/* Explicit Close Button */}
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="rounded-full h-7 w-7 sm:h-8 sm:h-8 shrink-0"> {/* Responsive size, Added shrink-0 */}
                      <XCircle className="h-4 w-4 sm:h-5 sm:h-5" /> {/* Responsive icon size */}
                      <span className="sr-only">Fechar</span>
                    </Button>
                  </SheetClose>
               </div>
              <nav className="flex-grow space-y-1.5 sm:space-y-2 p-3 sm:p-4 overflow-y-auto"> {/* Added overflow-y-auto */}
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                     className={cn(
                        "block text-sm sm:text-base font-medium rounded-md px-3 py-2 sm:px-4 sm:py-2.5 transition-colors duration-200", // Responsive padding and text size
                         activeSection === item.href ? "bg-accent/10 text-accent font-semibold" : "text-foreground hover:bg-muted hover:text-primary"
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
               <div className="p-4 border-t mt-auto text-center text-xs text-muted-foreground shrink-0"> {/* Added shrink-0 */}
                   © {new Date().getFullYear()} GreenVolution.bio
               </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

// Helper function for smooth scrolling with offset - Updated to accept navbarHeight and optional behavior
export const scrollToSection = (
    id: string,
    event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    navbarHeight: number = 64, // Provide default height
    behavior: ScrollBehavior = 'smooth' // Add behavior option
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

       // Use the specified scroll behavior
       window.scrollTo({
          top: offsetPosition,
          behavior: behavior
       });

       // Optional: Update URL hash without full navigation (improves accessibility)
       // Only update hash for non-programmatic scrolls if desired
       // if (event) {
       //    history.pushState(null, '', validId);
       // }

    } else {
        console.warn(`Scroll target element not found for id: ${validId}`);
    }
  } catch (e) {
      console.error(`Invalid selector for scroll target: ${validId}`, e);
  }
};



```]></content>
  </change>
  <change>
    <file>src/components/layout