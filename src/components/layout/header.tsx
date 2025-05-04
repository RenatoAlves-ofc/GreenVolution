'use client';

import React, { useState, useEffect } from 'react';
import { useTransition } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export function Header() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleExploreClick = () => {
    startTransition(() => {
      setIsAnimating(true);

      // Sequence of scrolls with pauses
      const sequence = [
        { id: '#plant-groups', delay: 700 }, // Scroll to Plant Groups after .7s
        { id: '#evolution', delay: 900 },    // Scroll to Evolution after .9s
        { id: '#curiosities', delay: 900 }, // Scroll to Curiosities after .9s
        { id: '#games', delay: 700 },       // Scroll to Games after .7s
        { id: '#chatbot', delay: 700 },     // Scroll to Chatbot after .7s
        { id: '#introduction', delay: 900 } // Scroll back to top after .9s
      ];

      let cumulativeDelay = 0;

      sequence.forEach(item => {
        cumulativeDelay += item.delay;
        setTimeout(() => {
          const element = document.querySelector(item.id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          // Reset animation state after the last scroll
          if (item.id === '#introduction') {
             setTimeout(() => setIsAnimating(false), 300); // Small delay before removing animation class
          }
        }, cumulativeDelay);
      });

      // Optionally, remove the animation class after the animation duration + last scroll delay
       const totalAnimationTime = sequence.reduce((sum, item) => sum + item.delay, 0) + 5000; // 5s for CSS animation + delays
       setTimeout(() => {
         // It might be better to let the last scroll finish and then reset
         // setIsAnimating(false); // Already handled in the loop
       }, totalAnimationTime);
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
          disabled={isAnimating}
        >
          {isAnimating ? 'Explorando...' : 'Vamos explorar'}
          {!isAnimating && <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />}
        </Button>
      </div>

       {/* Optional: decorative elements */}
       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
       <LeafIcon className="absolute bottom-10 left-10 text-primary/10 dark:text-primary/5 w-24 h-24 rotate-[-20deg] opacity-50 transition-opacity duration-500 ease-in-out" />
       <LeafIcon className="absolute top-20 right-10 text-accent/10 dark:text-accent/5 w-16 h-16 rotate-[30deg] opacity-50 transition-opacity duration-500 ease-in-out" />

    </header>
  );
}


// Simple Leaf Icon SVG Component
function LeafIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6 C9.5 14.52 12 13 13 12" />
    </svg>
  )
}
