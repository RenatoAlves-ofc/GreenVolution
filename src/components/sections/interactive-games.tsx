
'use client';

import React, { useState, useEffect, useRef } from 'react'; // Added useState, useEffect, useRef
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gamepad2, Brain, Workflow, XCircle } from 'lucide-react'; // Added XCircle
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { GeneralQuiz } from './general-quiz';
import { EvolutionCycleGame } from './evolution-cycle-game';

type GameInfo = {
  title: string;
  description: string;
  icon: React.ElementType;
  link?: string;
  component?: React.ElementType;
};

const gamesData: GameInfo[] = [
  {
    title: 'Quiz Geral de Identificação',
    description: 'Teste seus conhecimentos identificando a qual <strong class="font-semibold text-foreground">grupo</strong> pertence cada planta em um <i class="text-foreground/90 dark:text-foreground/85">desafio completo</i>.', // Adjusted dark mode emphasis
    icon: Brain,
    component: GeneralQuiz,
  },
  {
    title: 'Jogo do Ciclo Evolutivo',
    description: 'Organize os <strong class="font-semibold text-foreground">marcos evolutivos</strong> das plantas na <i class="text-foreground/90 dark:text-foreground/85">ordem correta</i>.', // Adjusted dark mode emphasis
    icon: Workflow,
    component: EvolutionCycleGame,
  },
];

export function InteractiveGames() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      const observer = new IntersectionObserver(
          (entries) => {
              entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                      setIsVisible(true);
                      observer.unobserve(entry.target);
                  }
              });
          },
          { threshold: 0.1 } // Trigger when 10% is visible
      );

      const currentRef = sectionRef.current;
      if (currentRef) {
          observer.observe(currentRef);
      }

      return () => {
          if (currentRef) {
              observer.unobserve(currentRef);
          }
      };
  }, []); // Keep dependencies empty

  return (
    <section
      id="games"
      ref={sectionRef}
      className={cn(
        "py-12 md:py-20 lg:py-24 bg-gradient-to-b from-background via-secondary/10 to-background transition-opacity duration-1000 ease-out", // Adjusted padding
        isVisible ? "opacity-100" : "opacity-0" // Apply fade-in based on visibility
      )}
      style={{ transitionDelay: isVisible ? '0ms' : '0ms' } as React.CSSProperties} // Removed delay for section, applied to children
    >
      <div className="container px-4 md:px-6">
        <div className={cn(
            "max-w-3xl mx-auto text-center mb-10 md:mb-12 lg:mb-16 transition-opacity-transform duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
           )}
           style={{ transitionDelay: isVisible ? '50ms' : '0ms' } as React.CSSProperties}
        > {/* Adjusted margin, conditional animation */}
           <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto text-accent mb-2 sm:mb-3 md:mb-4"/> {/* Responsive size, removed animation class */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-primary"> {/* Responsive heading */}
            Jogos <u className="decoration-accent decoration-2 underline-offset-4">Interativos Educativos</u>
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90"> {/* Responsive text, adjusted opacity */}
            Aprenda sobre plantas de forma <strong className="font-semibold text-foreground">divertida</strong> e <i className="text-foreground/90 dark:text-foreground/85">desafiadora</i>!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto"> {/* Adjusted max-width and gap */}
          {gamesData.map((game, index) => (
            <Card
              key={index}
              className={cn(
                  "flex flex-col items-center text-center p-4 sm:p-6 shadow-md bg-card transition-all duration-300 ease-in-out group", // Responsive padding
                  "hover:shadow-lg hover:-translate-y-1 hover:border-primary/40 border border-transparent hover:scale-[1.03]", // Adjusted hover effect
                  // Apply staggered fade-in to game cards once section is visible
                   "transition-opacity-transform duration-700 ease-out",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
              style={{ transitionDelay: isVisible ? `${150 + index * 150}ms` : '0ms' } as React.CSSProperties} // Stagger animation delay relative to section
            >
              <CardHeader className="p-0 mb-3 sm:mb-4"> {/* Responsive margin */}
                 <div className="p-2.5 sm:p-3 rounded-full bg-accent text-accent-foreground mb-2.5 sm:mb-3 inline-block transition-transform duration-300 group-hover:scale-105"> {/* Smaller scale, responsive padding */}
                    <game.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" /> {/* Responsive icon size */}
                 </div>
                <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold">{game.title}</CardTitle> {/* Responsive text size */}
              </CardHeader>
              <CardContent className="flex-grow">
                 {/* Use prose for consistent formatting */}
                 {/* Updated to use a div wrapper for dangerouslySetInnerHTML */}
                 <div className="text-sm sm:text-base text-foreground/90 dark:text-foreground/90 prose prose-sm sm:prose-base dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: game.description }}/> {/* Responsive prose, adjusted opacity */}
              </CardContent>

               {/* Conditional rendering with Dialog */}
               {game.component ? (
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="default" size="sm" className="mt-3 sm:mt-4 bg-primary hover:bg-primary/90 transition-transform duration-200 hover:scale-105 active:scale-100 text-xs sm:text-sm"> {/* Responsive size, margin, text */}
                        Jogar Agora
                     </Button>
                   </DialogTrigger>
                   {/* Added padding to DialogContent */}
                   <DialogContent className="w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl max-h-[90svh] flex flex-col p-0">
                     {/* Adjusted Header padding and added flex for alignment */}
                     <DialogHeader className="p-4 sm:p-6 pb-3 sm:pb-4 border-b sticky top-0 bg-background z-10 flex flex-row justify-between items-center shrink-0">
                       <div className="flex-grow min-w-0"> {/* Ensure title container can shrink */}
                         <DialogTitle className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary truncate">{game.title}</DialogTitle> {/* Responsive text size, Added truncate */}
                         <DialogDescription className="mt-1 text-xs sm:text-sm truncate">Teste seus conhecimentos!</DialogDescription> {/* Responsive text size and margin, Added truncate */}
                       </div>
                       {/* Explicit Close Button */}
                       <DialogClose asChild className="ml-2 shrink-0"> {/* Added margin left and shrink-0 */}
                          <Button variant="ghost" size="icon" className="rounded-full h-7 w-7 sm:h-8 sm:h-8"> {/* Responsive size */}
                            <XCircle className="h-4 w-4 sm:h-5 sm:h-5" /> {/* Responsive icon size */}
                            <span className="sr-only">Fechar</span>
                          </Button>
                       </DialogClose>
                     </DialogHeader>
                     {/* Added padding to scroll container */}
                     <div className="flex-grow overflow-y-auto p-4 sm:p-6 thin-scrollbar"> {/* Use thin-scrollbar, responsive padding */}
                        <game.component />
                     </div>
                   </DialogContent>
                 </Dialog>
               ) : game.link ? ( // Fallback for external links if needed later
                 <Button asChild variant="default" size="sm" className="mt-3 sm:mt-4 bg-primary hover:bg-primary/90 transition-transform duration-200 hover:scale-105 active:scale-100 text-xs sm:text-sm"> {/* Responsive size, margin, text */}
                    <Link href={game.link}>Jogar Agora</Link>
                 </Button>
               ) : (
                 <Button disabled variant="secondary" size="sm" className="mt-3 sm:mt-4 cursor-not-allowed text-xs sm:text-sm"> {/* Responsive size, margin, text */}
                    Em Breve
                 </Button>
               )}
            </Card>
          ))}
        </div>
         <p className={cn(
             "text-center text-xs sm:text-sm text-muted-foreground mt-8 md:mt-10 lg:mt-12 transition-opacity-transform duration-700 ease-out",
             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: isVisible ? `${150 + gamesData.length * 150 + 100}ms` : '0ms' } as React.CSSProperties}
         > {/* Delayed paragraph fade-in, responsive margin and text, conditional animation */}
            Nossos jogos são projetados para serem educativos e divertidos. Fique atento às novidades!
         </p>
      </div>
    </section>
  );
}
