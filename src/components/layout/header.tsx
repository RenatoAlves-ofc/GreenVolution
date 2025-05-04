'use client';

import React, { useState, useEffect } from 'react';
import { useTransition } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown, Trees } from 'lucide-react'; // Using Trees as a more generic plant icon if Leaf is not suitable everywhere

export function Header() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleExploreClick = () => {
    startTransition(() => {
      setIsAnimating(true);

      // Sequence of scrolls with pauses - These determine where the "root" appears to stop
      const sequence = [
        { id: '#plant-groups', delay: 1000 }, // Scroll to Plant Groups after 1s
        { id: '#evolution', delay: 1200 },    // Scroll to Evolution after 1.2s
        { id: '#curiosities', delay: 1200 }, // Scroll to Curiosities after 1.2s
        { id: '#games', delay: 1000 },       // Scroll to Games after 1s
        { id: '#chatbot', delay: 1000 },     // Scroll to Chatbot after 1s
        { id: '#introduction', delay: 1200 } // Scroll back to top after 1.2s
      ];

      let cumulativeDelay = 0;
      const totalScrollDuration = sequence.reduce((sum, item) => sum + item.delay, 0);

      sequence.forEach(item => {
        cumulativeDelay += item.delay;
        setTimeout(() => {
          const element = document.querySelector(item.id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          // Reset animation state after the last scroll animation is likely finished
          if (item.id === '#introduction') {
             // Wait a bit after the final scroll command before hiding the animation
             setTimeout(() => setIsAnimating(false), 500);
          }
        }, cumulativeDelay);
      });

      // Fallback to ensure animation stops eventually, even if scrolling fails
      const cssAnimationDuration = 6000; // Match the 6s duration in globals.css
      setTimeout(() => {
         // Check if still animating, then force stop
         setIsAnimating(current => {
            if (current) {
              console.log("Forcing animation stop via timeout.");
              return false;
            }
            return current;
          });
       }, totalScrollDuration + cssAnimationDuration + 1000); // Total scroll sequence + CSS animation + buffer
    });
  };


  return (
    <header id="introduction" className="relative flex flex-col items-center justify-center h-[calc(100vh-4rem)] min-h-[500px] text-center px-4 overflow-hidden bg-gradient-to-b from-background via-secondary/30 to-background">
      {/* Optional: Subtle background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-[3%] bg-[url('/images/leaf-pattern.svg')] bg-repeat"></div>

       {/* Animated Root Line - Conditionally render based on isAnimating state */}
      {isAnimating && <div className="root-animation"></div>}

      <div className="z-10 space-y-6 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-display leading-tight text-primary dark:text-primary-foreground">
          Descubra como as <span className="underline decoration-accent decoration-2 underline-offset-4">plantas moldam o planeta</span> –{' '}
          <span className="text-accent italic">e o seu conhecimento!</span>
        </h1>
        <p className="text-lg text-foreground/80 dark:text-foreground/70 max-w-xl mx-auto">
          Explore a <strong className="font-semibold text-foreground">fascinante jornada evolutiva</strong> dos grupos vegetais e desvende os segredos do <i className="text-foreground/90">reino Plantae</i>.
        </p>
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 py-3 text-lg font-semibold transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg"
          onClick={handleExploreClick}
          disabled={isAnimating || pending} // Disable button also during transition setup
        >
          {isAnimating ? 'Explorando...' : 'Vamos explorar'}
          {!isAnimating && <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />}
        </Button>
      </div>

       {/* Optional: decorative elements */}
       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
       {/* Using Trees icon as an alternative */}
       <Trees className="absolute bottom-10 left-10 text-primary/10 dark:text-primary/5 w-24 h-24 rotate-[-20deg] opacity-50 transition-opacity duration-500 ease-in-out" />
       <Trees className="absolute top-20 right-10 text-accent/10 dark:text-accent/5 w-16 h-16 rotate-[30deg] opacity-50 transition-opacity duration-500 ease-in-out" />

    </header>
  );
}
