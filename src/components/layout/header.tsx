
'use client';

import React, { useState, useEffect } from 'react';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Trees, Leaf } from 'lucide-react';
import { scrollToSection } from '@/components/layout/main-navbar'; // Import scrollToSection
import { cn } from '@/lib/utils';

export function Header() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleExploreClick = () => {
    startTransition(() => {
      setIsAnimating(true);

      // Sequence of sections to scroll to, doubled delays for ~120 second total duration
      // Using 'auto' scroll behavior for instant jumps, and 'smooth' for final return if desired
      // For a smoother overall feel, let's use 'smooth' throughout but keep long delays.
      const sequence = [
        { id: '#plant-groups', delay: 20000, behavior: 'smooth' as ScrollBehavior }, // ~20s delay, smooth scroll
        { id: '#evolution', delay: 20000, behavior: 'smooth' as ScrollBehavior }, // ~20s delay, smooth scroll
        { id: '#curiosities', delay: 20000, behavior: 'smooth' as ScrollBehavior }, // ~20s delay, smooth scroll
        { id: '#games', delay: 20000, behavior: 'smooth' as ScrollBehavior }, // ~20s delay, smooth scroll
        { id: '#chatbot', delay: 20000, behavior: 'smooth' as ScrollBehavior }, // ~20s delay, smooth scroll
        { id: '#introduction', delay: 20000, behavior: 'smooth' as ScrollBehavior } // ~20s delay, smooth scroll back to top
      ];

      let cumulativeDelay = 0;
      const totalScrollDuration = sequence.reduce((sum, item) => sum + item.delay, 0); // 120000ms

      sequence.forEach(item => {
        setTimeout(() => {
          // Using the scrollToSection helper which includes the navbar offset
          scrollToSection(item.id, undefined, 64, item.behavior); // Pass behavior from sequence
        }, cumulativeDelay);
        cumulativeDelay += item.delay; // Accumulate delay
      });

       // Set timeout to stop animation slightly after the last scroll should have finished
      setTimeout(() => {
         setIsAnimating(false);
       }, totalScrollDuration + 1000); // Add buffer for smoother finish

       // Backup timeout to prevent getting stuck in animating state
      setTimeout(() => {
         setIsAnimating(current => {
            if (current) {
              console.log("Forcing scroll animation stop via backup timeout.");
              return false;
            }
            return current;
          });
       }, totalScrollDuration + 5000); // Increased backup buffer

    });
  };


  return (
    <header
      id="introduction"
      className={cn(
        "relative flex flex-col items-center justify-center h-[calc(100svh-4rem)] min-h-[500px] sm:min-h-[550px] text-center px-4 sm:px-6 md:px-8 py-12 sm:py-16 overflow-hidden", // Adjusted padding
        "bg-gradient-to-br from-background via-secondary/20 to-background", // Subtle gradient change
        "transition-smooth" // Added smooth transition class
      )}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[3%] dark:opacity-[2%] bg-[url('/images/leaf-pattern.svg')] bg-repeat mix-blend-overlay"></div>

      <div className="z-10 space-y-6 sm:space-y-8 max-w-xl md:max-w-2xl lg:max-w-4xl"> {/* Adjusted max-width and spacing */}
        <h1
          className={cn(
              "text-3xl xs:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight font-display leading-tight text-primary dark:text-foreground animate-fade-in" // Use foreground for better dark mode contrast
          )}
          style={{ animationDelay: '100ms', '--fade-in-duration': '0.7s' } as React.CSSProperties} // Adjusted delay
        >
          Descubra como as <u className="decoration-accent decoration-2 underline-offset-2 sm:underline-offset-4">plantas moldam o planeta</u> –{' '} {/* Adjusted offset */}
          <span className="text-accent italic font-semibold">e o seu conhecimento!</span> {/* Adjusted emphasis */}
        </h1>
        <p className="text-base xs:text-lg sm:text-xl lg:text-2xl text-foreground/85 dark:text-foreground/90 max-w-md sm:max-w-xl md:max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '250ms', '--fade-in-duration': '0.7s' } as React.CSSProperties}> {/* Adjusted max-width and delay, slightly increased opacity */}
          Explore a <strong className="font-semibold text-foreground dark:text-foreground">fascinante jornada evolutiva</strong> dos grupos vegetais e desvende os segredos do <i className="text-foreground/90 dark:text-foreground/85">reino Plantae</i>.
        </p>
        <Button
          size="lg"
          className={cn(
            "bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6 py-2.5 sm:px-8 sm:py-3 text-base sm:text-lg font-semibold", // Responsive padding and text size
            "transition-transform duration-300 ease-in-out transform hover:scale-105 active:scale-100", // Consistent transform classes
            "shadow-lg hover:shadow-md", // Slightly reduce shadow on hover
            "animate-fade-in"
          )}
           style={{ animationDelay: '400ms', '--fade-in-duration': '0.7s' } as React.CSSProperties} // Adjusted delay
          onClick={handleExploreClick}
          disabled={isAnimating || pending}
        >
          {isAnimating ? 'Explorando...' : 'Vamos explorar'}
          {!isAnimating && <ArrowDown className="ml-1.5 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 animate-bounce" />} {/* Responsive icon and margin */}
        </Button>
      </div>

       {/* Optional: decorative elements - Adjusted opacity and position */}
       <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-40 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
       <Leaf
        className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 md:bottom-12 md:left-16 text-primary/10 dark:text-primary/5 w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rotate-[-25deg] opacity-50 transition-opacity duration-500 ease-in-out transform scale-x-[-1] animate-fade-in"
        style={{ animationDelay: '600ms', '--fade-in-duration': '1s' } as React.CSSProperties}
       /> {/* Responsive size and position */}
       <Trees
        className="absolute top-12 right-4 sm:top-16 sm:right-8 md:top-24 md:right-16 text-accent/10 dark:text-accent/5 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rotate-[35deg] opacity-50 transition-opacity duration-500 ease-in-out animate-fade-in"
        style={{ animationDelay: '700ms', '--fade-in-duration': '1s' } as React.CSSProperties}
       /> {/* Responsive size and position */}

    </header>
  );
}

