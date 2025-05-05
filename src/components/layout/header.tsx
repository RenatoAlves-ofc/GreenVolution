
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


```]></content>
  </change>
  <change>
    <file>src/components/sections/plant-group-details.tsx</file>
    <description>Checkup: Ensure `useEffect` dependencies in LifeCycleTimeline are correct. Adjust interaction observer threshold/margins slightly if needed for better active step detection during scroll/drag. Ensure scrollbar style is applied and functional.</description>
    <content><![CDATA[
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, HelpCircle, XCircle, Lightbulb, Atom, Recycle, MapPin, Users, Dna, Info, Milestone, Leaf, Brain, Loader2, ArrowRight, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PlantGroupData, LifeCycleStep } from '@/types/plant-group-types'; // Import types

interface PlantGroupDetailsProps {
  group: PlantGroupData;
}

// Helper function to format text
function formatText(text: string): string {
  if (!text) return '';
  // Use standard markdown processing for global styles
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-foreground/80">$1</em>') // Use <em> for italics
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}

// Component for the Life Cycle Timeline
function LifeCycleTimeline({ steps, groupId }: { steps: LifeCycleStep[], groupId: string }) {
    const [visibleStep, setVisibleStep] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    // Dragging state
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeftStart, setScrollLeftStart] = useState(0);
    const [hasDragged, setHasDragged] = useState(false); // Track if a drag occurred since last mousedown

    // Initialize or update refs array when steps change
    useEffect(() => {
        stepRefs.current = stepRefs.current.slice(0, steps.length);
    }, [steps]);

    // Scroll to the clicked step
    const handleStepClick = (index: number) => {
        // Prevent click action if a drag just ended
        if (hasDragged) {
            return;
        }
        const stepElement = stepRefs.current[index];
        const container = scrollContainerRef.current;
        if (stepElement && container) {
            const containerRect = container.getBoundingClientRect();
            const stepRect = stepElement.getBoundingClientRect();
            // Calculate scroll position to center the clicked element
            const scrollLeft = stepElement.offsetLeft - container.offsetLeft + (stepRect.width / 2) - (containerRect.width / 2);

            container.scrollTo({
                left: scrollLeft,
                behavior: 'smooth',
            });
            // Directly set visible step for immediate visual feedback
             setVisibleStep(index);
        }
    };


    // Intersection Observer for highlighting visible step during scroll/drag
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                let mostVisibleEntry: IntersectionObserverEntry | null = null;
                let maxRatio = 0;

                entries.forEach((entry) => {
                    // Prioritize fully visible or most visible entry near center
                    if (entry.intersectionRatio > maxRatio) {
                        maxRatio = entry.intersectionRatio;
                        mostVisibleEntry = entry;
                    }
                });

                 // Update visible step if a valid entry is found and visibility is significant
                 if (mostVisibleEntry && maxRatio > 0.5) { // Increased threshold slightly to 50%
                     const stepIndex = parseInt(mostVisibleEntry.target.getAttribute('data-step-index') || '0', 10);
                     // Only update if the step index actually changes
                     if (stepIndex !== visibleStep) {
                         setVisibleStep(stepIndex);
                     }
                 }
            },
            {
                 // Increased threshold array for more granular visibility checks
                 threshold: [0.5, 0.7, 0.9, 1.0], // Start threshold at 0.5
                 root: scrollContainerRef.current,
                 // Adjusted rootMargin slightly for better centering detection
                 rootMargin: "0px -35% 0px -35%"
            }
        );

        const currentRefs = stepRefs.current;
        currentRefs.forEach((item) => {
            if (item) observer.observe(item);
        });

        return () => {
            currentRefs.forEach((item) => {
                if (item) observer.unobserve(item);
            });
        }
        // Dependencies: Re-run observer if steps or groupId change, and include visibleStep to update correctly
    }, [steps, groupId, visibleStep]);

    // --- Dragging Logic ---
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!scrollContainerRef.current) return;
        setIsDragging(true);
        setHasDragged(false); // Reset drag tracker on new mousedown
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
        setScrollLeftStart(scrollContainerRef.current.scrollLeft);
        scrollContainerRef.current.style.cursor = 'grabbing';
        scrollContainerRef.current.style.userSelect = 'none'; // Prevent text selection
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging || !scrollContainerRef.current) return;
        e.preventDefault(); // Prevent default during move to avoid text selection etc.
        setHasDragged(true); // Mark that a drag is happening
        const x = e.pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startX) * 1.5; // Adjust multiplier for scroll speed
        scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
    };

    const handleMouseUpOrLeave = () => {
         if (!scrollContainerRef.current) return;
         if (isDragging) {
             setIsDragging(false);
             scrollContainerRef.current.style.cursor = 'grab';
             scrollContainerRef.current.style.userSelect = ''; // Re-enable text selection
             // Reset hasDragged slightly later to ensure click event checks the correct value
             setTimeout(() => setHasDragged(false), 50);
         }
    };
    // --- End Dragging Logic ---

    return (
        <div
            ref={scrollContainerRef}
            className="w-full overflow-x-auto pb-4 scroll-smooth cursor-grab thin-scrollbar" // Use thin-scrollbar class from globals.css
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave} // Stop dragging if mouse leaves container
        >
             {/* Inner container prevents text selection issues, applies padding */}
             <div className="flex items-stretch space-x-3 md:space-x-4 relative py-4 min-w-max px-4 sm:px-6 md:px-8 select-none"> {/* Adjusted padding */}
                {steps.map((step, index) => (
                    <React.Fragment key={`${groupId}-${step.stepNumber}`}>
                        <div
                            ref={el => stepRefs.current[index] = el}
                            id={`step-${groupId}-${index}`}
                            className={cn(
                                `life-cycle-step-${groupId}`,
                                "flex flex-col items-center text-center p-3 sm:p-4 rounded-lg border-2 shadow-sm bg-card min-w-[160px] sm:min-w-[180px] transition-all duration-300 ease-in-out transform flex-shrink-0", // Adjusted padding and min-width
                                // Active state: Slightly larger scale, full opacity, strong border
                                index === visibleStep
                                    ? 'scale-105 opacity-100 shadow-lg border-primary/90'
                                    // Inactive state: Normal scale, slightly reduced opacity, subtle border, full opacity on hover
                                    : 'scale-100 opacity-85 border-border/30 hover:opacity-100 hover:shadow-md hover:border-primary/40', // Opacity 85 for inactive
                                // Change cursor only on non-active steps to indicate clickability
                                index !== visibleStep ? 'cursor-pointer' : 'cursor-default',
                            )}
                            data-step-index={index}
                             // Use onClick for click handling
                             onClick={() => handleStepClick(index)}
                        >
                            <step.icon className={cn(
                                "w-7 h-7 sm:w-8 sm:h-8 mb-2 sm:mb-2.5 transition-colors duration-300", // Responsive icon size and margin
                                index === visibleStep ? step.color || 'text-primary' : 'text-muted-foreground'
                            )} />
                            <p className={cn(
                                "text-xs sm:text-sm font-semibold mb-1 sm:mb-1.5 flex-grow transition-colors duration-300", // Responsive text size and margin
                                index === visibleStep ? 'text-foreground' : 'text-muted-foreground'
                            )}>{step.title}</p>
                            <p className={cn(
                                "text-xs transition-colors duration-300", // Consistent text size
                                index === visibleStep ? 'text-muted-foreground' : 'text-muted-foreground/70' // Slightly lighter for inactive
                            )}>{step.description}</p>
                        </div>
                        {/* Arrow animation */}
                        {index < steps.length - 1 && (
                            <div className="flex items-center justify-center flex-shrink-0 px-1 sm:px-2"> {/* Responsive padding */}
                                <ArrowRight className={cn(
                                    "w-4 h-4 sm:w-5 sm:h-5 text-accent/80 shrink-0 transition-all duration-500 ease-in-out", // Responsive icon size
                                    // Arrow highlights if the step it points *from* is active
                                    index === visibleStep ? 'opacity-100 scale-110 text-accent animate-subtle-pulse' : 'opacity-40 scale-100',
                                )}
                                />
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}


export function PlantGroupDetails({ group }: PlantGroupDetailsProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback || isLoading) return;
    setSelectedAnswer(answer);
  };

  const checkAnswer = () => {
    if (!selectedAnswer) return;
    setIsLoading(true);
    setTimeout(() => {
        setShowFeedback(true);
        if (selectedAnswer === group.details.quiz[currentQuestionIndex].correctAnswer) {
        setScore(prev => prev + 1);
        }
        setIsLoading(false);
    }, 300);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < group.details.quiz.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setQuizComplete(false);
    setScore(0);
  };

  useEffect(() => {
    resetQuiz();
  }, [group.id]); // Reset quiz when the group changes


  const currentQuestion = group.details.quiz[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;

   if (!group || !group.details || !currentQuestion) {
     return <div className="flex justify-center items-center h-40"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
   }

  return (
    <div className="space-y-4 sm:space-y-6 p-1 md:p-2"> {/* Adjusted spacing */}
      <Tabs defaultValue="introducao" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-4 sm:mb-6 h-auto flex-wrap justify-center sm:h-10 gap-1 sm:gap-1.5 bg-muted/70 p-0.5 sm:p-1"> {/* Adjusted gap and padding */}
          <TabsTrigger value="introducao" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Introdução</TabsTrigger>
          <TabsTrigger value="reproducao" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Ciclo</TabsTrigger> {/* Shortened label */}
          <TabsTrigger value="morfologia" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Morfologia</TabsTrigger>
          <TabsTrigger value="ecologia" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Ecologia</TabsTrigger>
          <TabsTrigger value="importancia" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Importância</TabsTrigger>
          <TabsTrigger value="curiosidades" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Curiosidades</TabsTrigger>
          <TabsTrigger value="quiz" className="text-[11px] xs:text-xs sm:text-sm flex-1 py-1.5 sm:py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Quiz</TabsTrigger>
        </TabsList>

        {/* Introduction */}
        <TabsContent value="introducao">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-primary flex items-center gap-1.5 sm:gap-2"><BookOpen size={16} className="sm:size-18"/> Introdução Detalhada</CardTitle> {/* Responsive text and icon */}
                <CardDescription className="italic text-xs sm:text-sm">{group.scientificName}</CardDescription> {/* Responsive text */}
             </CardHeader>
             <CardContent className="px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-5 prose prose-sm sm:prose-base dark:prose-invert max-w-none"> {/* Responsive padding */}
                {group.details.introduction.split('\n').map((paragraph, index) => (
                  paragraph.trim() ? <p key={index} className="mb-2 sm:mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null // Adjusted margin
                ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* Reproduction & Life Cycle */}
        <TabsContent value="reproducao">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-primary flex items-center gap-1.5 sm:gap-2"><Recycle size={16} className="sm:size-18"/> Reprodução e Ciclo de Vida</CardTitle> {/* Responsive text and icon */}
                <CardDescription className="text-xs sm:text-sm">Visualize as etapas do ciclo de vida de {group.commonName}. Clique, arraste ou use scroll horizontal para navegar.</CardDescription> {/* Responsive text */}
             </CardHeader>
             <CardContent className="px-0 pt-2 pb-4 sm:px-0 sm:pt-3 sm:pb-5"> {/* Removed horizontal padding for timeline */}
                <LifeCycleTimeline steps={group.details.lifeCycleSteps} groupId={group.id} /> {/* Pass groupId */}
                 <details className="mt-4 sm:mt-6 px-4 sm:px-6 prose prose-sm sm:prose-base dark:prose-invert max-w-none"> {/* Added padding back for details */}
                    <summary className="cursor-pointer text-primary hover:underline font-medium text-xs sm:text-sm">Ver Descrição Detalhada do Ciclo</summary> {/* Responsive text */}
                    <div className="mt-2 sm:mt-3 space-y-2 sm:space-y-3 border-l-2 border-border pl-3 sm:pl-4">
                        {group.details.reproduction.split('\n').map((paragraph, index) => (
                            paragraph.trim() ? <p key={index} className="mb-2 sm:mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null // Adjusted margin
                         ))}
                    </div>
                 </details>
             </CardContent>
          </Card>
        </TabsContent>

        {/* Morphology */}
        <TabsContent value="morfologia">
          <Card className="border-primary/30 bg-card animate-fade-in">
            <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-primary flex items-center gap-1.5 sm:gap-2"><Dna size={16} className="sm:size-18"/> Anatomia & Morfologia</CardTitle> {/* Responsive text and icon */}
            </CardHeader>
            <CardContent className="px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-5 prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-3 sm:space-y-4"> {/* Responsive padding and spacing */}
                 {group.details.anatomy.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? <p key={index} className="mb-3 sm:mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                 ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Ecology */}
        <TabsContent value="ecologia">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-primary flex items-center gap-1.5 sm:gap-2"><MapPin size={16} className="sm:size-18"/> Ecologia e Distribuição</CardTitle> {/* Responsive text and icon */}
             </CardHeader>
             <CardContent className="px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-5 prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-4 sm:space-y-6"> {/* Responsive padding and spacing */}
                 <div>
                    <h5 className="font-semibold text-foreground mb-1.5 sm:mb-2 flex items-center gap-1 sm:gap-1.5 text-sm sm:text-base"><MapPin size={14} className="sm:size-16 text-muted-foreground"/> Distribuição:</h5> {/* Responsive text and icon */}
                    <p className="ml-1 text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: formatText(group.details.ecology.distribution) }} /> {/* Responsive text */}
                 </div>
                <div>
                    <h5 className="font-semibold text-foreground mb-1.5 sm:mb-2 flex items-center gap-1 sm:gap-1.5 text-sm sm:text-base"><Leaf size={14} className="sm:size-16 text-muted-foreground"/> Funções Ecológicas:</h5> {/* Responsive text and icon */}
                    <ul className="list-disc list-outside space-y-1.5 sm:space-y-2 pl-5 sm:pl-6 text-sm sm:text-base"> {/* Responsive text and spacing */}
                        {group.details.ecology.ecologicalFunctions.map((func, index) => (
                             func.trim() ? <li key={index} dangerouslySetInnerHTML={{ __html: formatText(func) }} /> : null
                        ))}
                    </ul>
                </div>
             </CardContent>
          </Card>
        </TabsContent>

         {/* Importance */}
        <TabsContent value="importancia">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                 <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-primary flex items-center gap-1.5 sm:gap-2"><Users size={16} className="sm:size-18"/> Importância Biológica e Cultural</CardTitle> {/* Responsive text and icon */}
             </CardHeader>
             <CardContent className="px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-5 prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-3 sm:space-y-4"> {/* Responsive padding and spacing */}
                  {group.details.importance.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? <p key={index} className="mb-3 sm:mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                  ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* Curiosities */}
        <TabsContent value="curiosidades">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                 <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-primary flex items-center gap-1.5 sm:gap-2"><Lightbulb size={16} className="sm:size-18"/> Curiosidades e Fatos Rápidos</CardTitle> {/* Responsive text and icon */}
             </CardHeader>
             <CardContent className="px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-5 prose prose-sm sm:prose-base dark:prose-invert max-w-none"> {/* Responsive padding */}
                 <ul className="list-disc list-outside space-y-2 sm:space-y-3 pl-5 sm:pl-6"> {/* Responsive spacing */}
                    {group.details.curiosities.map((fact, index) => (
                         fact.trim() ? <li key={index} dangerouslySetInnerHTML={{ __html: formatText(fact) }} /> : null
                    ))}
                 </ul>
             </CardContent>
          </Card>
        </TabsContent>

        {/* Quiz */}
        <TabsContent value="quiz">
          <Card className="border-accent/50 bg-card animate-fade-in">
             <CardHeader className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3"> {/* Responsive padding */}
                <CardTitle as="h4" className="text-base sm:text-lg md:text-xl font-semibold text-accent flex items-center gap-1.5 sm:gap-2"><HelpCircle size={16} className="sm:size-18"/> MiniQuiz Interativo</CardTitle> {/* Responsive text and icon */}
                <CardDescription className="text-xs sm:text-sm">Teste seus conhecimentos sobre <strong className="font-semibold">{group.commonName}</strong>!</CardDescription> {/* Responsive text */}
             </CardHeader>
            <CardContent className="px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-5"> {/* Responsive padding */}
              {!quizComplete && currentQuestion ? (
                <div className="space-y-4 sm:space-y-5">
                  <p className="font-medium text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: `${currentQuestionIndex + 1}. ${formatText(currentQuestion.question)}`}}/> {/* Responsive text */}
                  <div className="space-y-2 sm:space-y-2.5">
                    {currentQuestion.options.map((option) => (
                      <Button
                        key={option}
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left h-auto py-2 px-3 sm:py-2.5 sm:px-4 text-xs sm:text-sm", // Responsive padding and text
                            "transition-all duration-150 ease-in-out",
                            "border-border hover:border-primary/50 hover:bg-primary/5",
                            selectedAnswer === option && !showFeedback && "border-primary bg-primary/10 text-primary ring-1 ring-primary",
                            showFeedback && option === currentQuestion.correctAnswer && "!bg-green-100 !border-green-400 !text-green-900 dark:!bg-green-900/30 dark:!border-green-700 dark:!text-green-300",
                            showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && "!bg-red-100 !border-red-400 !text-red-900 dark:!bg-red-900/30 dark:!border-red-700 dark:!text-red-300",
                            (showFeedback || isLoading) && "cursor-not-allowed opacity-75"
                        )}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={showFeedback || isLoading}
                        aria-pressed={selectedAnswer === option}
                      >
                         {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-1.5 sm:mr-2.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-green-700 dark:text-green-400"/>} {/* Responsive icon and margin */}
                         {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-1.5 sm:mr-2.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-red-700 dark:text-red-400"/>} {/* Responsive icon and margin */}
                         {/* Use a placeholder div for consistent alignment when no icon is shown */}
                         {!showFeedback && <div className="mr-1.5 sm:mr-2.5 h-3.5 w-3.5 sm:h-4 w-4 shrink-0" />} {/* Responsive placeholder */}

                        <span dangerouslySetInnerHTML={{ __html: formatText(option) }}/>
                      </Button>
                    ))}
                  </div>
                  {showFeedback && (
                    <div className={cn(
                      "text-xs sm:text-sm p-3 sm:p-3.5 rounded-md border mt-4 sm:mt-5 flex flex-col gap-1 sm:gap-1.5 animate-fade-in", // Responsive padding, margin, and text
                      isCorrect ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                    )}>
                       <p className="font-medium">
                           {isCorrect ? <strong className="font-semibold">Correto!</strong> : <> <strong className="font-semibold">Incorreto.</strong> A resposta correta é: <em className="text-current/90 font-medium not-italic" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.correctAnswer) }}/></>} {/* Use <em> with not-italic */}
                       </p>
                       {currentQuestion.explanation && <p className="text-[10px] sm:text-xs opacity-90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.explanation) }}/>} {/* Responsive text */}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-4 sm:space-y-5 py-6 sm:py-8 animate-fade-in"> {/* Responsive padding and spacing */}
                  <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-500 mx-auto"/> {/* Responsive icon */}
                  <p className="text-base sm:text-lg font-semibold">Quiz Completo!</p> {/* Responsive text */}
                  <p className="text-xs sm:text-sm text-muted-foreground">Você acertou <strong className="font-semibold text-foreground">{score}</strong> de <strong className="font-semibold text-foreground">{group.details.quiz.length}</strong> perguntas.</p> {/* Responsive text */}
                  <Button onClick={resetQuiz} variant="outline" size="sm">
                      <Recycle className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4"/> {/* Responsive icon and margin */}
                      Tentar Novamente
                  </Button>
                </div>
              )}
            </CardContent>
             <CardFooter className="flex justify-end border-t pt-3 sm:pt-4 mt-3 sm:mt-4 min-h-[50px] sm:min-h-[60px] bg-muted/30 p-3 sm:p-4"> {/* Responsive padding, margin, height */}
                {!quizComplete && !showFeedback && (
                    <Button onClick={checkAnswer} disabled={!selectedAnswer || isLoading} className="min-w-[90px] sm:min-w-[120px]" size="sm"> {/* Responsive min-width */}
                       {isLoading ? <Loader2 className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 animate-spin"/> : <CheckCircle className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4"/>} {/* Responsive icon and margin */}
                        Verificar
                    </Button>
                )}
                {!quizComplete && showFeedback && (
                     <Button onClick={nextQuestion} className="min-w-[90px] sm:min-w-[120px]" variant="secondary" size="sm"> {/* Responsive min-width */}
                         {currentQuestionIndex < group.details.quiz.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
                         <Milestone className="ml-1.5 sm:ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4"/> {/* Responsive icon and margin */}
                     </Button>
                )}
                 {quizComplete && (
                    <Button onClick={resetQuiz} variant="outline" size="sm">
                        <Recycle className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4"/> {/* Responsive icon and margin */}
                        Tentar Novamente
                    </Button>
                 )}
             </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

```]></content>
  </change>
  <change>
    <file>src/components/sections/evolution-timeline.tsx</file>
    <description>Checkup: Validate icon usage, ensure text formatting helper is correctly imported/defined, and check animation timings and effects. Correct any alignment issues in the alternating layout.</description>
    <content><![CDATA[
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Waves, Scaling, LandPlot, Network, Dna, Package, Wind, Flower, Apple, Bug, Milestone, Sparkles, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

// Helper function to format text (bold, italic, underline)
function formatText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-foreground/80">$1</em>') // Use <em> for italics
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Updated timeline events with refined descriptions and icons
const timelineEvents = [
  {
    id: 1,
    title: 'Vida Aquática Ancestral',
    group: 'Algas Verdes',
    description: `*Algas verdes* ancestrais viviam na __água__, com estrutura simples e sem tecidos especializados para a vida terrestre.`,
    icon: Waves,
    color: 'text-cyan-600 dark:text-cyan-400',
  },
  {
    id: 2,
    title: 'Pressão Seletiva: Ambiente Terrestre',
    group: 'Transição',
    description: `Mudanças ambientais e competição criaram __pressões seletivas__, favorecendo organismos capazes de sobreviver fora d'água.`,
    icon: Scaling,
    color: 'text-orange-600 dark:text-orange-400',
  },
  {
    id: 3,
    title: 'Aparecimento das Briófitas',
    group: 'Briófitas',
    description: `Primeiras plantas **avasculares** a colonizar a terra, com __cutícula__ e __embrião protegido__, mas ainda dependentes de água.`,
    icon: LandPlot,
    color: 'text-green-600 dark:text-green-400',
  },
  {
    id: 4,
    title: 'Surgimento das Pteridófitas',
    group: 'Pteridófitas - Inovação',
    description: `Desenvolvimento do __tecido vascular__ (*xilema* e *floema*), permitindo maior **porte** e eficiência no transporte de água.`,
    icon: Network, // Represents vascular network
    color: 'text-emerald-600 dark:text-emerald-400',
  },
   {
    id: 5,
    title: 'Evolução da Semente: Gimnospermas',
    group: 'Gimnospermas - Inovação',
    description: `Surge a **semente "nua"** (protegendo o embrião) e o **grão de pólen**, eliminando a __dependência da água__ para a fecundação.`,
    icon: Package, // Represents seed
    color: 'text-yellow-700 dark:text-yellow-500',
  },
  {
    id: 6,
    title: 'Conquista de Novos Ambientes',
    group: 'Gimnospermas - Expansão',
    description: `A semente e o pólen (disperso pelo *vento*) permitem colonizar ambientes __mais secos e frios__, como as *coníferas*.`,
    icon: Wind, // Represents wind dispersal/adaptation
    color: 'text-sky-600 dark:text-sky-400',
  },
   {
    id: 7,
    title: 'Aparecimento das Flores: Angiospermas',
    group: 'Angiospermas - Inovação',
    description: `Desenvolvimento da **flor**, estrutura que atrai **polinizadores** (insetos, aves), e ocorrência da __fecundação dupla__.`,
    icon: Flower,
    color: 'text-pink-500 dark:text-pink-400',
  },
   {
    id: 8,
    title: 'Evolução do Fruto',
    group: 'Angiospermas - Inovação',
    description: `O ovário da flor se desenvolve no **fruto**, que __protege a semente__ e auxilia na sua **dispersão** por animais e outros meios.`,
    icon: Apple,
    color: 'text-red-600 dark:text-red-500',
  },
  {
    id: 9,
    title: 'Coevolução e Domínio Atual',
    group: 'Angiospermas - Diversificação',
    description: `Intensa **coevolução** com animais leva a uma __explosão de diversidade__. Angiospermas tornam-se o grupo **dominante** globalmente.`,
    icon: Bug, // Represents coevolution with insects/animals
    color: 'text-purple-600 dark:text-purple-400',
  },
    {
    id: 10,
    title: 'Presente e Futuro',
    group: 'Biodiversidade Atual',
    description: `A contínua interação entre plantas e ambiente molda a __biodiversidade__ que vemos hoje, enfrentando novos desafios climáticos e ecológicos.`,
    icon: Milestone, // Represents current state/future
    color: 'text-indigo-500 dark:text-indigo-400',
  },
];

export function EvolutionTimeline() {
    const [isVisible, setIsVisible] = React.useState(false);
    const sectionRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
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
    }, []);

  return (
    <section id="evolution" className="py-12 md:py-20 lg:py-24 bg-muted/40" ref={sectionRef}> {/* Adjusted padding */}
      <div className="container px-4 md:px-6">
        <div className={cn(
                "max-w-3xl mx-auto text-center mb-10 md:mb-12 lg:mb-16 transition-opacity duration-1000 ease-out", // Adjusted margin, increased duration
                 isVisible ? "opacity-100" : "opacity-0"
             )}
             style={{ transitionDelay: isVisible ? '100ms' : '0ms' }} // Adjusted section fade-in delay
        >
           <Dna className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto text-primary mb-2 md:mb-3 lg:mb-4"/> {/* Responsive size */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-foreground"> {/* Responsive heading */}
            A Jornada <span className="heading-accent underline decoration-accent decoration-2 underline-offset-4">Evolutiva</span> das Plantas
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90"> {/* Responsive text, adjusted opacity */}
            Visualize os marcos cruciais que moldaram o reino vegetal, desde as algas ancestrais até a diversidade atual.
          </p>
        </div>

        {/* Timeline visualization - Alternating Left/Right */}
        <div className="relative w-full max-w-3xl lg:max-w-4xl mx-auto py-4 md:py-6 lg:py-8"> {/* Adjusted max-width and padding */}
           {/* Central Vertical Line */}
           <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-border/60 rounded-full -translate-x-1/2 hidden md:block" aria-hidden="true"></div> {/* Adjusted width */}

           <div className="space-y-10 md:space-y-0"> {/* Adjusted spacing */}
            {timelineEvents.map((event, index) => {
                const isLeft = index % 2 === 0;
                return (
                    <div
                      key={event.id}
                      className={cn(
                        "relative flex items-center w-full transition-all duration-1000 ease-out transform", // Base transition classes, duration 1000ms
                        // Apply animation based on visibility
                        isVisible ? `opacity-100 translate-y-0 translate-x-0` : 'opacity-0',
                         // Initial position for animation based on side
                         isLeft ? 'md:-translate-x-6 lg:-translate-x-8' : 'md:translate-x-6 lg:translate-x-8', // Horizontal offset for desktop entry (responsive)
                         'translate-y-6 sm:translate-y-8', // Vertical offset for entry (responsive)
                         // Alternating alignment for md+ screens
                         "flex-col md:flex-row",
                         isLeft ? "md:justify-start" : "md:justify-end" // Use justify for positioning card container
                      )}
                      style={{ transitionDelay: isVisible ? `${250 + index * 200}ms` : '0ms' }} // Adjusted stagger delay to 200ms
                    >
                        {/* Card Container Wrapper - Needed for correct alternating layout */}
                        <div className={cn(
                            "w-full md:w-1/2",
                            isLeft ? "md:pr-6 lg:pr-8" : "md:pl-6 lg:pl-8", // Responsive padding from center line
                             // Text alignment inside the card should match its side
                            isLeft ? "md:text-right" : "md:text-left",
                            "text-center mb-6 md:mb-0" // Default center for mobile, add bottom margin for mobile only
                         )}>
                            <Card className={cn(
                               "shadow-md hover:shadow-lg border group w-full h-full", // Reduced initial shadow
                               `border-border/30 hover:border-primary/40 transition-all duration-300 hover:scale-[1.02] bg-card`, // Adjusted hover effect
                               "flex flex-col"
                            )}>
                                <CardHeader className={cn(
                                    "pb-1.5 sm:pb-2 pt-3 sm:pt-4 flex-col items-center gap-1.5 sm:gap-2 px-4 sm:px-6", // Responsive padding, default column center align
                                    // Desktop alignment: row, potentially reversed
                                    "md:flex-row md:items-start", // Align items start on desktop row
                                    isLeft ? "md:flex-row-reverse md:pr-4" : "md:pl-4" // Reverse icon/title on LEFT side on desktop, adjust padding
                                    )}>
                                    <div className={cn("p-1.5 sm:p-2 rounded-full bg-muted inline-block border border-border/50", event.color)}> {/* Responsive padding */}
                                        <event.icon className="w-4 h-4 sm:w-5 sm:h-5" /> {/* Responsive icon size */}
                                    </div>
                                    <div className={cn(
                                        "flex-grow text-center", // Default center align text
                                        isLeft ? "md:text-right" : "md:text-left" // Align text left/right on desktop
                                        )}>
                                        {/* Use foreground directly for CardTitle */}
                                        <CardTitle as="h4" className="text-sm sm:text-base md:text-lg font-semibold text-foreground">{event.title}</CardTitle> {/* Responsive text size, use foreground */}
                                        <CardDescription className="text-[11px] sm:text-xs italic text-muted-foreground">{event.group}</CardDescription> {/* Responsive text size */}
                                    </div>
                                </CardHeader>
                                <CardContent className={cn(
                                     "pt-0 pb-3 sm:pb-4 flex-grow px-3 sm:px-4", // Responsive padding
                                      isLeft ? "md:text-right" : "md:text-left", // Align content text
                                      "text-center" // Default center for mobile
                                )}>
                                    {/* Adjust prose size for responsiveness */}
                                    <div className="text-[11px] xs:text-xs sm:text-sm text-foreground/85 dark:text-foreground/90 leading-relaxed prose prose-xs sm:prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: formatText(event.description) }}/> {/* Adjusted text size and opacity */}
                                </CardContent>
                            </Card>
                        </div>

                         {/* Central Icon/Dot on the line (visible on md+) */}
                         <div className={cn(
                             "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-3.5 md:h-3.5 bg-primary rounded-full border-2 md:border-3 border-background hidden md:block z-10 shadow", // Responsive size and border
                             // Animate the dot appearance
                             isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                             'transition-all duration-500 ease-out'
                            )}
                            style={{ transitionDelay: isVisible ? `${250 + index * 200 + 150}ms` : '0ms' }} // Delay slightly after card
                            aria-hidden="true">
                        </div>

                        {/* Vertical line connectors for mobile (Simplified) */}
                        {/* Top connector (for all but first) */}
                         {index > 0 && <div className="absolute left-1/2 -translate-x-1/2 h-6 w-0.5 bg-border/50 top-[-1.5rem] md:hidden" aria-hidden="true"></div>} {/* Adjusted height and position */}
                         {/* Mobile Dot */}
                         <div className="absolute left-1/2 top-0 -translate-x-1/2 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background md:hidden shadow" aria-hidden="true"></div> {/* Adjusted size */}
                         {/* Bottom connector (for all but last) */}
                         {index < timelineEvents.length - 1 && <div className="absolute left-1/2 -translate-x-1/2 h-6 w-0.5 bg-border/50 bottom-[-1.5rem] md:hidden" aria-hidden="true"></div>} {/* Adjusted height and position */}

                    </div>
                );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

```]></content>
  </change>
  <change>
    <file>src/components/sections/curiosities-plant-of-the-day.tsx</file>
    <description>Checkup: Ensure `useEffect` logic for randomization and visibility is correct and avoids hydration errors. Check `hasMounted` usage. Validate button states and animations.</description>
    <content><![CDATA[
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Award, Droplet, Bone, CalendarHeart, RefreshCw, CircleHelp, Leaf } from 'lucide-react'; // Using CircleHelp instead of Bone for carnivourous plants
import { Skeleton } from '@/components/ui/skeleton'; // Import Skeleton
import { cn } from '@/lib/utils';

// Define types for data
type Curiosity = {
  title: string;
  fact: string;
  icon: React.ElementType;
};

type PlantOfTheDay = {
  name: string;
  scientificName: string;
  message: string;
};

// Helper function to format text (bold, italic, underline) - Moved outside component
function formatText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-foreground/90">$1</em>') // Use <em> for italics
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Sample Data (Enhanced and expanded)
const allCuriositiesData: Curiosity[] = [
  {
    title: 'Plantas Carnívoras',
    fact: 'Evoluíram em solos **pobres em nutrientes**, <strong class="font-semibold">capturando insetos</strong> para obter *nitrogênio*.',
    icon: CircleHelp, // Using CircleHelp icon
  },
  {
    title: 'Plantas Medicinais',
    fact: 'Muitos remédios modernos derivam de compostos vegetais, como a <strong class="font-semibold">aspirina</strong> (do *salgueiro*).',
    icon: Droplet,
  },
  {
    title: 'Plantas Recordistas',
    fact: 'A <strong class="font-semibold">Sequoia-gigante</strong> é a __maior árvore em volume__, enquanto a *Vitória-régia* tem a __maior folha flutuante__.',
    icon: Award,
  },
   {
    title: 'Plantas do Deserto',
    fact: '<strong class="font-semibold">Cactos</strong> armazenam água nos caules e têm *espinhos* (folhas modificadas) para __reduzir a perda d\'água__.',
    icon: Leaf, // Changed to Leaf icon for relevance
  },
  {
    title: 'Fósseis Vivos',
    fact: 'O *Ginkgo biloba* é uma árvore cujos fósseis datam de 270 milhões de anos, um __testemunho da resistência__.',
    icon: Award,
  },
  {
    title: 'Mimetismo Vegetal',
    fact: 'Algumas *orquídeas* imitam insetos fêmeas para <strong class="font-semibold">atrair machos</strong> e garantir a polinização.',
    icon: Lightbulb,
  },
  {
    title: 'Movimento Rápido',
    fact: 'A "planta sensível" (*Mimosa pudica*) fecha suas folhas ao toque como __mecanismo de defesa__ contra herbívoros.',
    icon: Lightbulb,
  },
   {
    title: 'Gigantes Submarinos',
    fact: 'Algas como o *Kelp* podem crescer até <strong class="font-semibold">60 cm por dia</strong>, formando vastas florestas submarinas.',
    icon: Award,
   },
  {
    title: 'Comunicação Química',
    fact: 'Plantas podem liberar <strong class="font-semibold">compostos voláteis</strong> para __alertar vizinhas__ sobre ataques de herbívoros.',
    icon: Lightbulb,
  },
  {
    title: 'Flores Noturnas',
    fact: 'A *Dama-da-noite* abre suas flores à noite, exalando perfume para __atrair mariposas polinizadoras__.',
    icon: Lightbulb,
  },
    {
    title: 'Raízes Aéreas',
    fact: 'Orquídeas epífitas possuem *velame*, uma camada de células mortas nas raízes que __absorve umidade do ar__.',
    icon: Droplet,
  },
   {
    title: 'Defesa com Látex',
    fact: 'Muitas plantas, como a *seringueira*, produzem látex que __atua como defesa__ contra insetos e patógenos.',
    icon: Droplet,
   },
];

const plantOfTheDayData: PlantOfTheDay[] = [
  {
    name: 'Girassol (Helianthus annuus)',
    scientificName: 'Helianthus annuus',
    message: 'Como o girassol, <strong class="font-semibold">siga a luz</strong>, mesmo nos dias nublados. __Acredite no seu potencial__ e floresça!',
  },
   {
    name: 'Orquídea Fantasma (Dendrophylax lindenii)',
    scientificName: 'Dendrophylax lindenii',
    message: 'A beleza pode surgir nos lugares mais <strong class="font-semibold">inesperados</strong>, mesmo sem raízes aparentes. __Confie na sua singularidade!__',
   },
    {
    name: 'Baobá (Adansonia)',
    scientificName: 'Adansonia',
    message: 'Seja como o Baobá, <strong class="font-semibold">armazene sua força</strong> interior. Em tempos difíceis, você terá __reservas para prosperar__.',
   },
   {
    name: 'Vitória-Régia (Victoria amazonica)',
    scientificName: 'Victoria amazonica',
    message: '<strong class="font-semibold">Expanda-se</strong> e mostre sua força, como a Vitória-Régia que suporta tanto peso. __Acredite na sua capacidade!__',
   },
   {
    name: 'Sequoia (Sequoiadendron giganteum)', // Corrected scientific name slightly
    scientificName: 'Sequoiadendron giganteum',
    message: 'Busque o alto, como a Sequoia. Mesmo que a jornada seja longa, sua <strong class="font-semibold">persistência</strong> trará __grandes resultados__.',
   },
    {
    name: 'Flor-Cadáver (Amorphophallus titanum)',
    scientificName: 'Amorphophallus titanum',
    message: '<strong class="font-semibold">Abrace sua individualidade</strong>, mesmo que pareça diferente. Sua __singularidade é o que te destaca!__',
   },
   {
    name: 'Dente-de-Leão (Taraxacum officinale)',
    scientificName: 'Taraxacum officinale',
    message: 'Como o Dente-de-Leão, <strong class="font-semibold">espalhe suas sementes</strong> (ideias e sonhos). __Deixe sua marca no mundo!__',
   },
    {
    name: 'Bromélia (Bromeliaceae)',
    scientificName: 'Bromeliaceae',
    message: '<strong class="font-semibold">Adapte-se</strong> ao ambiente, como a Bromélia que encontra água nas alturas. Use sua __inteligência para superar desafios!__',
   },
    {
    name: 'Cacto (Cactaceae)',
    scientificName: 'Cactaceae',
    message: '<strong class="font-semibold">Conserve sua energia</strong>, como o Cacto no deserto. __Use seus recursos com sabedoria!__',
   },
    {
    name: 'Musgo (Bryophyta)',
    scientificName: 'Bryophyta',
    message: 'Pequeno mas <strong class="font-semibold">resiliente</strong>, o musgo prospera onde outros não conseguem. Encontre força na __humildade e adaptabilidade__.',
   },
    {
    name: 'Ginkgo Biloba',
    scientificName: 'Ginkgo biloba',
    message: 'Como o Ginkgo, um fóssil vivo, <strong class="font-semibold">conecte-se com sua história</strong> e resista às mudanças. Sua __herança é sua força__.',
    },
    {
    name: 'Bambu (Bambusoideae)',
    scientificName: 'Bambusoideae',
    message: 'Seja <strong class="font-semibold">flexível</strong> como o bambu, que se curva com o vento mas não quebra. A __flexibilidade é essencial__ para o crescimento.',
   },
];

const NUMBER_OF_VISIBLE_CURIOSITIES = 4;

export function CuriositiesPlantOfTheDay() {
    const [currentPlantIndex, setCurrentPlantIndex] = useState(0);
    const [currentPlant, setCurrentPlant] = useState<PlantOfTheDay | null>(null);
    const [visibleCuriosities, setVisibleCuriosities] = useState<Curiosity[]>([]);
    const [shuffledCuriosities, setShuffledCuriosities] = useState([...allCuriositiesData]);
    const [isRefreshing, setIsRefreshing] = useState(false); // State for refresh animation
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = React.useRef<HTMLDivElement>(null);
    const [hasMounted, setHasMounted] = useState(false); // Track client mount

    // Ensure randomization happens only client-side
    useEffect(() => {
      setHasMounted(true);
      const randomIndex = Math.floor(Math.random() * plantOfTheDayData.length);
      setCurrentPlantIndex(randomIndex);
      // setCurrentPlant is handled by the next useEffect based on currentPlantIndex and hasMounted
      refreshCuriosities(); // Initial shuffle on mount
    }, []); // Empty dependency array ensures this runs only once on mount

    const shuffleArray = (array: any[]) => {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }
        return array;
    };

    const refreshCuriosities = () => {
      if (!hasMounted) return; // Don't run shuffle on server
      setIsRefreshing(true); // Start animation
      // Add a small delay for visual feedback before changing content
      setTimeout(() => {
          const newlyShuffled = shuffleArray([...allCuriositiesData]);
          setShuffledCuriosities(newlyShuffled);
          setVisibleCuriosities(newlyShuffled.slice(0, NUMBER_OF_VISIBLE_CURIOSITIES));
          setIsRefreshing(false); // End animation
      }, 300); // 300ms delay
    };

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
    }, []);

    // Update currentPlant when index changes or when component mounts client-side
    useEffect(() => {
        if (hasMounted) {
           // Ensure index is valid before accessing data
           if (currentPlantIndex >= 0 && currentPlantIndex < plantOfTheDayData.length) {
                setCurrentPlant(plantOfTheDayData[currentPlantIndex]);
           } else {
               // Handle invalid index, perhaps reset to 0 or log error
               console.warn("Invalid plant index:", currentPlantIndex);
               setCurrentPlantIndex(0); // Reset to 0 as a fallback
               setCurrentPlant(plantOfTheDayData[0]);
           }
        }
    }, [currentPlantIndex, hasMounted]); // Dependency array includes hasMounted


  return (
    <section
      id="curiosities"
      ref={sectionRef}
      className={cn(
          "py-12 md:py-20 lg:py-24 bg-background transition-opacity duration-1000 ease-out", // Adjusted padding
           isVisible ? "opacity-100" : "opacity-0" // Apply fade-in based on visibility
      )}
      style={{ transitionDelay: isVisible ? '300ms' : '0ms' }} // Section fade-in delay, using transitionDelay
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12 lg:mb-16"> {/* Adjusted margin */}
           {/* Simplified Heading */}
           <Lightbulb className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto text-accent mb-2 md:mb-3 lg:mb-4 animate-fade-in" style={{ animationDelay: isVisible ? '350ms' : '0ms' }}/> {/* Responsive size, conditional animation delay */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-foreground animate-fade-in" style={{ animationDelay: isVisible ? '450ms' : '0ms' }}> {/* Use foreground, conditional animation delay */}
            <span className="heading-accent underline decoration-accent decoration-2 underline-offset-4">Inspiração</span> e <span className="heading-accent underline decoration-accent decoration-2 underline-offset-4">Curiosidades</span> Vegetais
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90 animate-fade-in" style={{ animationDelay: isVisible ? '550ms' : '0ms' }}> {/* Responsive text, adjusted opacity, conditional animation delay */}
            Descubra <strong className="font-semibold text-foreground">fatos incríveis</strong> e encontre <i className="text-foreground/90 dark:text-foreground/85">inspiração</i> na planta do dia!
          </p>
        </div>

        {/* Plant of the Day */}
        <div className={cn("mb-12 md:mb-16 lg:mb-20 transition-all duration-700 ease-out", isVisible ? "animate-fade-in" : "opacity-0")} style={{ animationDelay: isVisible ? '650ms' : '0ms' }}> {/* Adjusted delay and margin, conditional animation delay */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-center mb-6 md:mb-8 flex items-center justify-center gap-2 text-foreground"> {/* Responsive text and margin, ensure text-foreground */}
             <CalendarHeart className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-accent"/> <strong className="font-semibold text-foreground dark:text-foreground">Planta Inspiradora do Dia</strong>
          </h3>
           {hasMounted && currentPlant ? ( // Render only after mount and if currentPlant is available
            <Card className="max-w-2xl mx-auto overflow-hidden shadow-lg border-accent/50 border bg-gradient-to-br from-card via-card to-accent/5 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]"> {/* Added hover scale */}
              <div className="p-5 sm:p-6 md:p-8"> {/* Increased padding */}
                <CardTitle as="h4" className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-1.5 text-foreground">{currentPlant.name}</CardTitle> {/* Responsive text */}
                <CardDescription className="text-xs sm:text-sm italic text-muted-foreground mb-3 sm:mb-4">{currentPlant.scientificName}</CardDescription> {/* Responsive text */}
                {/* Use prose for better text formatting */}
                <div
                    className="text-base text-foreground/90 dark:text-foreground/95 leading-relaxed prose prose-sm sm:prose-base dark:prose-invert max-w-none" // Adjusted opacity, ensured dark mode has better contrast
                    dangerouslySetInnerHTML={{ __html: formatText(currentPlant.message) }}
                />
              </div>
            </Card>
          ) : (
             <Card className="max-w-2xl mx-auto animate-pulse bg-muted/50">
                <div className="p-5 sm:p-6 md:p-8 space-y-3 sm:space-y-4"> {/* Responsive padding and spacing */}
                    <Skeleton className="h-6 bg-muted rounded w-3/4"/>
                    <Skeleton className="h-4 bg-muted rounded w-1/2"/>
                    <Skeleton className="h-4 bg-muted rounded w-full"/>
                    <Skeleton className="h-4 bg-muted rounded w-5/6"/>
                </div>
             </Card>
          )}
        </div>

        {/* Curiosities Grid */}
        <div className={cn("transition-all duration-700 ease-out", isVisible ? "animate-fade-in" : "opacity-0")} style={{ animationDelay: isVisible ? '850ms' : '0ms' }}> {/* Adjusted delay, conditional animation delay */}
           <div className="flex items-center justify-center gap-2 mb-6 md:mb-8"> {/* Use items-center for vertical alignment */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-center text-foreground"> {/* Responsive text, ensure text-foreground */}
              <strong className="font-semibold text-foreground dark:text-foreground">Fatos Curiosos</strong>
            </h3>
             <Button variant="ghost" size="icon" onClick={refreshCuriosities} className="rounded-full hover:bg-accent/10 transition-colors h-7 w-7 sm:h-8 sm:w-8" aria-label="Recarregar Curiosidades" disabled={isRefreshing || !hasMounted}> {/* Responsive size, disable until mounted */}
                <RefreshCw className={cn("w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground", isRefreshing && "animate-spin")} /> {/* Responsive icon size */}
             </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto"> {/* Responsive gap */}
            {hasMounted && visibleCuriosities.length > 0 ? ( // Render only after mount
                visibleCuriosities.map((curiosity, index) => (
                <Card key={`${curiosity.title}-${index}`} className={cn(
                    "overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 ease-in-out flex flex-col group hover:-translate-y-1 bg-card hover:scale-[1.03]", // Added hover scale
                     // Apply staggered fade-in to curiosity cards once section is visible
                    isVisible ? "animate-fade-in" : "opacity-0"
                   )}
                   style={{ animationDelay: isVisible ? `${900 + index * 120}ms` : '0ms' }} // Adjusted stagger animation delay
                >
                    <CardHeader className="pb-1.5 sm:pb-2 pt-3 sm:pt-4 flex flex-row items-center gap-2 sm:gap-3 px-3 sm:px-4"> {/* Responsive padding and gap */}
                      <curiosity.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary transition-colors duration-300 group-hover:text-accent shrink-0" /> {/* Responsive icon size, Added shrink-0 */}
                      <CardTitle as="h4" className="text-sm sm:text-base font-semibold text-foreground transition-colors duration-300 group-hover:text-foreground">{curiosity.title}</CardTitle> {/* Responsive text size */}
                    </CardHeader>
                    <CardContent className="flex-grow pt-0 pb-3 sm:pb-4 px-3 sm:px-4"> {/* Responsive padding */}
                      {/* Use prose for better text formatting */}
                      <div className="text-xs sm:text-sm text-foreground/90 dark:text-foreground/90 leading-relaxed prose prose-xs sm:prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: formatText(curiosity.fact) }}/> {/* Responsive prose, adjusted opacity */}
                    </CardContent>
                </Card>
                ))
            ) : (
                // Loading skeletons (can show these before mount too)
                Array.from({ length: NUMBER_OF_VISIBLE_CURIOSITIES }).map((_, index) => (
                    <Card key={`skeleton-${index}`} className="overflow-hidden shadow-md flex flex-col animate-pulse bg-muted/50">
                        <CardHeader className="pb-1.5 sm:pb-2 pt-3 sm:pt-4 flex flex-row items-center gap-2 sm:gap-3 px-3 sm:px-4"> {/* Responsive padding and gap */}
                            <Skeleton className="w-5 h-5 rounded-full"/>
                            <Skeleton className="h-5 w-3/4"/>
                        </CardHeader>
                        <CardContent className="flex-grow pt-0 pb-3 sm:pb-4 px-3 sm:px-4 space-y-1.5 sm:space-y-2"> {/* Responsive padding and space */}
                            <Skeleton className="h-4 w-full"/>
                            <Skeleton className="h-4 w-5/6"/>
                        </CardContent>
                    </Card>
                ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}


```]></content>
  </change>
  <change>
    <file>src/components/sections/educational-chatbot.tsx</file>
    <description>Checkup: Verify state management for messages, input, and loading. Ensure `useEffect` for scrolling to bottom and focusing input works correctly. Check `hasMounted` usage to prevent hydration errors. Confirm API call handling and error states.</description>
    <content><![CDATA[
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, MessageSquare, Bot, User, Loader2, X, Minus } from 'lucide-react';
import { askBot, type AskBotInput, type AskBotOutput } from '@/ai/flows/educational-chatbot';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton'; // Import Skeleton
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
};

// Helper function to format bot messages with markdown-like emphasis
const formatBotMessage = (text: string): string => {
    if (!text) return '';
    // Process markdown-like formatting
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<i class="text-foreground/90 dark:text-foreground/85">$1</i>') // Italic with adjusted dark mode contrast
        .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>') // Underline
        .replace(/\n/g, '<br />'); // Newlines
};


export function EducationalChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null); // Ref for the viewport
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = useState(false); // State to track client mount


  useEffect(() => {
      setHasMounted(true); // Set mounted state on client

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
  }, []);

  // Scroll to bottom when messages change or chat opens/loads
  useEffect(() => {
    if (isChatOpen && viewportRef.current) {
        const viewport = viewportRef.current;
        // Use setTimeout to allow the DOM to update before scrolling
        setTimeout(() => {
            viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }, 100); // Small delay can help ensure rendering is complete
    }
  }, [messages, isChatOpen]);


  // Focus input when chat opens
  useEffect(() => {
    if (isChatOpen && hasMounted) { // Ensure focus only happens client-side
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300); // Delay allows transition to complete
      return () => clearTimeout(timer);
    }
  }, [isChatOpen, hasMounted]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text || isLoading || !hasMounted) return; // Ensure mounted before sending

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const input: AskBotInput = { question: text };
      const output: AskBotOutput = await askBot(input);
      // Use the raw output text here, formatting happens during render
      const botMessage: Message = { id: (Date.now() + 1).toString(), text: output.answer, sender: 'bot' };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error calling chatbot:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Desculpe, ocorreu um erro ao processar sua pergunta. Tente novamente mais tarde.',
        sender: 'bot',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
       // Refocus input after bot responds, ensuring chat is still open
      requestAnimationFrame(() => {
          if (isChatOpen && hasMounted) {
             inputRef.current?.focus();
          }
      });
    }
  };

  const toggleChat = () => {
    setIsChatOpen(prev => !prev);
  }

  return (
    <section
       id="chatbot"
       ref={sectionRef}
       className={cn(
           "py-12 md:py-20 lg:py-24 bg-background relative transition-opacity duration-1000 ease-out", // Adjusted padding
           isVisible ? "opacity-100" : "opacity-0"
       )}
       style={{ transitionDelay: isVisible ? '900ms' : '0ms' }} // Adjust delay as needed
    >
        {/* Chat Toggle Button */}
        <Button
            variant="default"
            size="lg"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 rounded-full shadow-lg w-14 h-14 sm:w-16 sm:h-16 p-0 flex items-center justify-center bg-accent hover:bg-accent/90 transition-transform duration-300 ease-in-out hover:scale-110 active:scale-100 animate-subtle-pulse" // Responsive size and position
            onClick={toggleChat}
            aria-label={isChatOpen ? "Fechar Chatbot" : "Abrir Chatbot"}
            aria-expanded={isChatOpen}
        >
            {/* Animated Icon */}
            <div className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center overflow-hidden"> {/* Responsive size */}
                 <X className={cn("w-full h-full absolute transition-all duration-300 ease-out", isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-50")} />
                 <MessageSquare className={cn("w-full h-full absolute transition-all duration-300 ease-out", !isChatOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-180 scale-50")} />
            </div>
        </Button>

       {/* Chat Window */}
       <div className={cn(
           "fixed bottom-[calc(4rem+1rem)] right-4 sm:bottom-24 sm:right-6 z-40 transition-all duration-300 ease-out", // Adjusted position for mobile
           isChatOpen ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-10 pointer-events-none"
        )}>
          {/* Card takes full height defined, internal elements manage scrolling */}
          <Card className="w-[calc(100vw-2rem)] max-w-[380px] sm:w-[380px] h-[60svh] sm:h-[65svh] max-h-[600px] sm:max-h-[700px] shadow-xl flex flex-col border-accent/80 border-2 rounded-lg overflow-hidden bg-card"> {/* Responsive width and height */}
            {/* Chat Header - Non-scrollable */}
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b p-3 sm:p-4 bg-muted/50 shrink-0"> {/* Responsive padding */}
              <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-1.5 sm:gap-2"> {/* Responsive text and gap */}
                 <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-primary"/> Chatbot Educativo
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={toggleChat} className="h-6 w-6 sm:h-7 sm:w-7 rounded-full hover:bg-accent/20 shrink-0" aria-label="Fechar Chat"> {/* Responsive size, Added shrink-0 */}
                 <Minus className="h-3.5 w-3.5 sm:h-4 sm:h-4"/> {/* Responsive size */}
                 <span className="sr-only">Fechar Chat</span>
              </Button>
            </CardHeader>

            {/* Chat Content & Messages - Scrollable */}
            <CardContent className="p-0 flex-grow overflow-hidden"> {/* Allow content to grow and hide overflow */}
              {hasMounted ? ( // Conditionally render ScrollArea only on client
                <ScrollArea className="h-full thin-scrollbar" viewportRef={viewportRef}> {/* Pass viewportRef here, added thin scrollbar */}
                  <div className="space-y-3 sm:space-y-4 px-3 py-3 sm:px-4 sm:py-4"> {/* Responsive padding and spacing */}
                    {/* Initial Bot Message */}
                    {messages.length === 0 && (
                      <div className="flex items-start gap-2 sm:gap-3 animate-fade-in">
                        <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border bg-muted shrink-0"> {/* Responsive avatar */}
                          <AvatarFallback><Bot size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                        </Avatar>
                        <div className="bg-muted rounded-lg p-2.5 sm:p-3.5 max-w-[85%] shadow-sm"> {/* Responsive padding */}
                          <p className="text-xs sm:text-sm text-muted-foreground">Olá! Sou o GreenBot. Pergunte-me sobre os 4 principais grupos de plantas: <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> ou <strong className="font-semibold text-foreground">Angiospermas</strong>!</p> {/* Responsive text */}
                        </div>
                      </div>
                    )}
                    {/* Rendered Messages */}
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          'flex items-end gap-2 sm:gap-2.5 animate-fade-in', // Responsive gap
                          message.sender === 'user' ? 'justify-end' : 'justify-start'
                        )}
                        style={{ animationDuration: '350ms' }} // Slightly longer message fade-in
                      >
                        {/* Bot Avatar */}
                        {message.sender === 'bot' && (
                          <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border bg-muted shrink-0"> {/* Responsive avatar */}
                            <AvatarFallback><Bot size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                          </Avatar>
                        )}
                        {/* Message Bubble */}
                        <div
                          className={cn(
                            'rounded-lg p-2 sm:p-3 max-w-[85%] shadow-sm break-words', // Responsive padding
                            message.sender === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          )}
                        >
                          {/* Use dangerouslySetInnerHTML for bot messages */}
                          {message.sender === 'bot' ? (
                              <div className="text-xs sm:text-sm prose prose-xs sm:prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-strong:text-foreground dark:prose-strong:text-foreground prose-em:text-foreground/90 dark:prose-em:text-foreground/90 prose-u:decoration-accent" dangerouslySetInnerHTML={{ __html: formatBotMessage(message.text) }} /> // Responsive text/prose, custom prose styles
                          ) : (
                              <p className="text-xs sm:text-sm">{message.text}</p> // Responsive text
                          )}
                        </div>
                        {/* User Avatar */}
                        {message.sender === 'user' && (
                          <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border shrink-0"> {/* Responsive avatar */}
                          <AvatarFallback><User size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                          </Avatar>
                        )}
                      </div>
                    ))}
                    {/* Loading Indicator */}
                    {isLoading && (
                      <div className="flex items-start gap-2 sm:gap-3 animate-fade-in">
                        <Avatar className="w-7 h-7 sm:w-8 sm:h-8 border bg-muted shrink-0"> {/* Responsive avatar */}
                          <AvatarFallback><Bot size={16} className="sm:size-18"/></AvatarFallback> {/* Responsive icon */}
                        </Avatar>
                        <div className="bg-muted rounded-lg p-2.5 sm:p-3 max-w-[80%]">
                          <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-primary" /> {/* Responsive icon */}
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              ) : (
                // Placeholder or loading state until mounted
                <div className="p-4 space-y-4">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-10 w-3/4" />
                  <Skeleton className="h-10 w-1/2 ml-auto" />
                </div>
              )}
            </CardContent>

             {/* Input Form - Non-scrollable */}
              <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-3 sm:p-4 border-t bg-background shrink-0"> {/* Responsive padding */}
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Pergunte algo..."
                  className="flex-1 h-9 sm:h-10 text-sm sm:text-base" // Responsive height and text
                  disabled={isLoading || !hasMounted} // Disable input until mounted
                  aria-label="Digite sua pergunta"
                  autoComplete="off"
                />
                <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim() || !hasMounted} className="transition-colors bg-primary hover:bg-primary/90 shrink-0 h-9 w-9 sm:h-10 sm:w-10" aria-label="Enviar mensagem"> {/* Responsive size */}
                  {isLoading ? <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" /> : <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />} {/* Responsive icon */}
                  <span className="sr-only">Enviar mensagem</span>
                </Button>
              </form>
          </Card>
       </div>

        {/* Section Content (Visible when chat is closed/background) */}
         <div className="container px-4 md:px-6 text-center">
             <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-primary mb-3 sm:mb-4"> {/* Responsive heading */}
                Tem <span className="underline decoration-accent decoration-2 underline-offset-4">Dúvidas?</span>
             </h2>
             <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90 max-w-2xl mx-auto mb-6 sm:mb-8"> {/* Responsive text and margin, adjusted opacity */}
                Utilize nosso <strong className="font-semibold text-foreground">Chatbot Educativo</strong> clicando no ícone <MessageSquare className="inline-block w-4 h-4 sm:w-5 sm:h-5 text-accent align-middle mx-0.5 sm:mx-1"/> no canto inferior direito para tirar suas dúvidas sobre os grupos vegetais! {/* Responsive icon and margin */}
             </p>
             <p className="text-muted-foreground text-sm sm:text-base">Exemplos: "<i className="text-foreground/90 dark:text-foreground/85">Qual a diferença entre gimnospermas e angiospermas?</i>", "<i className="text-foreground/90 dark:text-foreground/85">Onde vivem as briófitas?</i>".</p> {/* Responsive text, adjusted opacity */}

         </div>

    </section>
  );
}


```]></content>
  </change>
  <change>
    <file>src/components/sections/interactive-games.tsx</file>
    <description>Checkup: Ensure Dialog trigger and content structure is correct. Validate game component rendering within the Dialog. Check animation delays and visibility logic.</description>
    <content><![CDATA[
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
  }, []);

  return (
    <section
      id="games"
      ref={sectionRef}
      className={cn(
        "py-12 md:py-20 lg:py-24 bg-gradient-to-b from-background via-secondary/10 to-background transition-opacity duration-1000 ease-out", // Adjusted padding
        isVisible ? "opacity-100" : "opacity-0" // Apply fade-in based on visibility
      )}
      style={{ transitionDelay: isVisible ? '0ms' : '0ms' }} // Removed delay for section, applied to children
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12 lg:mb-16"> {/* Adjusted margin */}
           <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto text-accent mb-2 sm:mb-3 md:mb-4 animate-fade-in" style={{ animationDelay: isVisible ? '50ms' : '0ms' }}/> {/* Responsive size, conditional animation delay */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-primary animate-fade-in" style={{ animationDelay: isVisible ? '150ms' : '0ms' }}> {/* Responsive heading, conditional animation delay */}
            Jogos <u className="decoration-accent decoration-2 underline-offset-4">Interativos Educativos</u>
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90 animate-fade-in" style={{ animationDelay: isVisible ? '250ms' : '0ms' }}> {/* Responsive text, adjusted opacity, conditional animation delay */}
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
                  isVisible ? "animate-fade-in" : "opacity-0"
              )}
              style={{ animationDelay: isVisible ? `${300 + index * 150}ms` : '0ms' }} // Stagger animation delay relative to section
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
         <p className="text-center text-xs sm:text-sm text-muted-foreground mt-8 md:mt-10 lg:mt-12 animate-fade-in" style={{ animationDelay: isVisible ? `${300 + gamesData.length * 150 + 100}ms` : '0ms' }}> {/* Delayed paragraph fade-in, responsive margin and text */}
            Nossos jogos são projetados para serem educativos e divertidos. Fique atento às novidades!
         </p>
      </div>
    </section>
  );
}


```]></content>
  </change>
  <change>
    <file>src/components/layout/main-navbar.tsx</file>
    <description>Checkup: Ensure navbar sticks correctly. Check active section highlighting logic and IntersectionObserver setup. Verify mobile sheet behavior and theme toggle functionality/animation.</description>
    <content><![CDATA[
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
    <file>src/components/layout/footer.tsx</file>
    <description>Checkup: Confirm `useState` and `useEffect` usage respects hydration rules. Verify QR code generation and display logic in Popover and Dialog. Check toast notifications and copy-to-clipboard functionality.</description>
    <content><![CDATA[
'use client';

import React, { useState, useEffect } from 'react';
import { Leaf, Share2, Copy, QrCode, Check, Expand } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog'; // Added DialogClose
import QRCode from 'qrcode.react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function Footer() {
  // Set the URL directly to the hardcoded link
  const [currentUrl, setCurrentUrl] = useState('https://9000-idx-studio-1746356218109.cluster-vpxjqdstfzgs6qeiaf7rdlsqrc.cloudworkstations.dev');
  const [copied, setCopied] = useState(false);
  const [isQrVisible, setIsQrVisible] = useState(false); // Controls visibility in popover
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false); // State for QR Dialog
  const { toast } = useToast();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  // Removed useEffect hook that used window.location.href

  // Set currentYear only on client side after mount
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);


  const handleCopyLink = async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      toast({
        title: "Link Copiado!",
        description: "O link da página foi copiado para a área de transferência.",
        duration: 3000, // 3 seconds
      });
      setTimeout(() => setCopied(false), 2000); // Reset copied state after 2 seconds
    } catch (err) {
      console.error('Falha ao copiar link: ', err);
      toast({
        variant: "destructive",
        title: "Erro ao Copiar",
        description: "Não foi possível copiar o link. Tente novamente.",
        duration: 3000,
      });
    }
  };

  // Toggle QR code visibility in popover
  const toggleQrVisibility = () => {
      setIsQrVisible(prev => !prev);
  }

  // Open the QR code dialog and close the popover
  const openQrDialog = () => {
      setPopoverOpen(false); // Close popover first
      setQrDialogOpen(true); // Then open dialog
      setIsQrVisible(false); // Hide QR in popover when dialog opens
  }

  return (
    <footer className="py-6 md:py-8 border-t bg-muted/40">
      <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0"> {/* Added gap for mobile */}
        <div className="flex items-center gap-3 mb-4 md:mb-0"> {/* Increased gap */}
           <Leaf className="h-5 w-5 text-primary shrink-0" /> {/* Added shrink-0 */}
          <span className="text-sm font-medium text-foreground shrink-0">GreenVolution.bio</span> {/* Added shrink-0 */}

           {/* Share Button */}
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full hover:bg-accent/20 shrink-0"> {/* Added shrink-0 */}
                   <Share2 className="h-4 w-4 text-muted-foreground hover:text-accent" />
                   <span className="sr-only">Compartilhar Página</span>
                 </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2 space-y-2" align="start" sideOffset={8}>
                 <h4 className="text-sm font-medium text-center px-2 text-muted-foreground">Compartilhar</h4>
                 <Button
                   variant="ghost"
                   className="w-full justify-start h-9 text-xs sm:text-sm" // Responsive text
                   onClick={handleCopyLink}
                   disabled={!currentUrl}
                 >
                   {copied ? <Check className="mr-2 h-4 w-4 text-green-500" /> : <Copy className="mr-2 h-4 w-4" />}
                   Copiar Link
                 </Button>
                 <Button
                   variant="ghost"
                   className="w-full justify-start h-9 text-xs sm:text-sm" // Responsive text
                   onClick={toggleQrVisibility} // Toggle visibility in popover
                 >
                   <QrCode className="mr-2 h-4 w-4" />
                   {isQrVisible ? 'Esconder QR Code' : 'Mostrar QR Code'}
                 </Button>
                 {/* QR Code displayed inside the Popover */}
                 {isQrVisible && currentUrl && (
                     <div className="relative p-2 bg-background rounded-md flex justify-center items-center border cursor-pointer group" onClick={openQrDialog}>
                       <QRCode
                         value={currentUrl}
                         size={96} // Smaller size in popover
                         level={"H"}
                         includeMargin={false}
                       />
                       {/* Overlay with Expand Icon */}
                       <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md">
                         <Expand className="h-6 w-6 text-white" />
                       </div>
                       <span className="sr-only">Ampliar QR Code</span>
                     </div>
                 )}
              </PopoverContent>
            </Popover>

             {/* QR Code Dialog - Triggered manually */}
              <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
                {/* DialogTrigger is not needed here as we open it programmatically */}
                <DialogContent className="w-[90vw] max-w-[300px] sm:max-w-[300px] p-4 sm:p-6 flex flex-col items-center"> {/* Adjusted width and padding */}
                   <DialogHeader className="mb-3 sm:mb-4 w-full"> {/* Adjusted margin, w-full for centering title */}
                      <DialogTitle className="text-center text-base sm:text-lg">QR Code da Página</DialogTitle> {/* Responsive title */}
                   </DialogHeader>
                   {/* Nicely padded white background for the QR code */}
                   <div className="p-3 sm:p-4 bg-white rounded-lg border border-border shadow-md"> {/* Adjusted padding */}
                     <QRCode
                        value={currentUrl || ''} // Ensure value is not null/undefined
                        size={180} // Responsive size for QR code
                        className="w-full h-auto max-w-[180px] sm:max-w-[220px]" // Ensure it fits
                        level={"H"}
                        includeMargin={true}
                        bgColor="#ffffff"
                        fgColor="#000000"
                     />
                   </div>
                   {/* Display the URL below the QR code */}
                   <p className="text-[10px] sm:text-xs text-muted-foreground mt-3 sm:mt-4 text-center break-all max-w-full px-2"> {/* Adjusted text size and margin */}
                       {currentUrl}
                   </p>
                   {/* Explicit Close button at the bottom */}
                   <DialogClose asChild>
                       <Button variant="outline" size="sm" className="mt-4 sm:mt-5 w-full sm:w-auto"> {/* Responsive size and margin */}
                           Fechar
                       </Button>
                   </DialogClose>
                </DialogContent>
              </Dialog>

        </div>
         <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-right"> {/* Responsive text size */}
           {currentYear ? (
             <>
               © {currentYear} GreenVolution.bio. Todos os direitos reservados. <br className="sm:hidden"/>
               Um projeto educacional sobre o fascinante mundo das plantas.
             </>
           ) : (
             // Placeholder or loading text before year is available
             <span>Carregando informações do rodapé...</span>
           )}
         </p>
      </div>
    </footer>
  );
}

```]></content>
  </change>
  <change>
    <description>Checkup: No issues found. Component structure and functionality appear correct.</description>
    <file>src/app/page.tsx</file>
    <content><![CDATA[import { Header } from '@/components/layout/header';
import { PlantGroups } from '@/components/sections/plant-groups';
import { EvolutionTimeline } from '@/components/sections/evolution-timeline'; // Re-added import
import { CuriositiesPlantOfTheDay } from '@/components/sections/curiosities-plant-of-the-day';
import { InteractiveGames } from '@/components/sections/interactive-games';
import { EducationalChatbot } from '@/components/sections/educational-chatbot';
import { MainNavbar } from '@/components/layout/main-navbar';
import { Footer } from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNavbar />
      <main className="flex-grow">
        <Header />
        <PlantGroups />
        <EvolutionTimeline /> {/* Re-added usage */}
        <CuriositiesPlantOfTheDay />
        <InteractiveGames />
        <EducationalChatbot />
      </main>
      <Footer />
    </div>
  );
}
