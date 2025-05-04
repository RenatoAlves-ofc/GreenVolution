
'use client';

import React, { useState, useEffect } from 'react';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Trees } from 'lucide-react';
import { scrollToSection } from '@/components/layout/main-navbar'; // Import scrollToSection

export function Header() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleExploreClick = () => {
    startTransition(() => {
      setIsAnimating(true);

      // Sequence of sections to scroll to, with further increased delays for slower animation
      const sequence = [
        { id: '#plant-groups', delay: 2200 }, // Further Increased delay
        { id: '#evolution', delay: 2400 }, // Further Increased delay
        { id: '#curiosities', delay: 2400 }, // Further Increased delay
        { id: '#games', delay: 2200 }, // Further Increased delay
        { id: '#chatbot', delay: 2200 }, // Further Increased delay
        { id: '#introduction', delay: 2400 } // Further Increased delay back to top
      ];

      let cumulativeDelay = 0;
      const totalScrollDuration = sequence.reduce((sum, item) => sum + item.delay, 0);

      sequence.forEach(item => {
        setTimeout(() => {
          scrollToSection(item.id); // Use the imported helper function
          // Reset animation state after the last scroll animation is likely finished
          if (item.id === '#introduction') {
             // Slightly longer timeout after last scroll, increased from 800 to 1000
             setTimeout(() => setIsAnimating(false), 1000);
          }
        }, cumulativeDelay);
        cumulativeDelay += item.delay; // Accumulate delay for next step
      });

       // Timeout to force reset animation state if something goes wrong
       // Set this longer than the total cumulative delay + reasonable scroll time
       // Increased buffer from 2000 to 2500
      setTimeout(() => {
         setIsAnimating(current => {
            if (current) {
              console.log("Forcing scroll animation stop via timeout.");
              return false;
            }
            return current;
          });
       }, totalScrollDuration + 2500);

    });
  };


  return (
    <header id="introduction" className="relative flex flex-col items-center justify-center h-[calc(100vh-4rem)] min-h-[500px] text-center px-4 overflow-hidden bg-gradient-to-b from-background via-secondary/30 to-background">
      {/* Optional: Subtle background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-[3%] bg-[url('/images/leaf-pattern.svg')] bg-repeat"></div>

      {/* Removed Animated Root Line */}
      {/* {isAnimating && <div className="root-animation"></div>} */}

      <div className="z-10 space-y-6 max-w-3xl">
        {/* Adjusted heading size and leading for better readability */}
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-display leading-tight md:leading-snug text-primary dark:text-primary-foreground">
          Descubra como as <u className="decoration-accent decoration-2 underline-offset-4">plantas moldam o planeta</u> –{' '}
          <i className="text-accent italic">e o seu conhecimento!</i>
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 dark:text-foreground/70 max-w-xl mx-auto"> {/* Slightly larger paragraph */}
          Explore a <strong className="font-semibold text-foreground">fascinante jornada evolutiva</strong> dos grupos vegetais e desvende os segredos do <i className="text-foreground/90">reino Plantae</i>.
        </p>
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 py-3 text-lg font-semibold transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg"
          onClick={handleExploreClick}
          disabled={isAnimating || pending}
        >
          {isAnimating ? 'Explorando...' : 'Vamos explorar'}
          {!isAnimating && <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />}
        </Button>
      </div>

       {/* Optional: decorative elements - Reduced opacity */}
       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
       <Trees className="absolute bottom-10 left-10 text-primary/5 dark:text-primary/3 w-24 h-24 rotate-[-20deg] opacity-40 transition-opacity duration-500 ease-in-out" />
       <Trees className="absolute top-20 right-10 text-accent/5 dark:text-accent/3 w-16 h-16 rotate-[30deg] opacity-40 transition-opacity duration-500 ease-in-out" />

    </header>
  );
}
