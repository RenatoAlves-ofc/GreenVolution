
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, HelpCircle, CircleX, Lightbulb, Atom, Recycle, MapPin, Users, Dna, Info, Milestone, Leaf, Brain, Loader2, ArrowRight, BookOpen } from 'lucide-react';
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
    .replace(/\*(.*?)\*/g, '<em class="text-foreground/80 dark:text-foreground/85">$1</em>') // Use <em> for italics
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
                    if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
                         // Check if the element is reasonably centered horizontally
                        const container = scrollContainerRef.current;
                        if (container) {
                            const containerRect = container.getBoundingClientRect();
                            const entryRect = entry.boundingClientRect;
                            const containerCenter = containerRect.left + containerRect.width / 2;
                            const entryCenter = entryRect.left + entryRect.width / 2;
                            const centerOffset = Math.abs(containerCenter - entryCenter);

                            // Consider it centered if offset is less than half the container width (adjustable)
                            // AND if it has the highest intersection ratio so far
                             if (centerOffset < containerRect.width / 3) {
                                 maxRatio = entry.intersectionRatio;
                                 mostVisibleEntry = entry;
                             } else if (entry.intersectionRatio > maxRatio && !mostVisibleEntry) {
                                // Fallback to most visible if none are centered yet
                                 maxRatio = entry.intersectionRatio;
                                 mostVisibleEntry = entry;
                             }
                        }
                    }
                });

                 // Update visible step if a valid entry is found and visibility is significant
                 if (mostVisibleEntry && maxRatio > 0.3) { // Reduced threshold slightly to 30% for flexibility
                     const stepIndex = parseInt(mostVisibleEntry.target.getAttribute('data-step-index') || '0', 10);
                     // Only update if the step index actually changes
                     if (stepIndex !== visibleStep) {
                         setVisibleStep(stepIndex);
                     }
                 }
            },
            {
                 // Increased threshold array for more granular visibility checks
                 threshold: [0.3, 0.5, 0.7, 0.9, 1.0], // Start threshold lower
                 root: scrollContainerRef.current,
                 // Adjusted rootMargin slightly for better centering detection
                 rootMargin: "0px -30% 0px -30%" // Slightly wider center area detection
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
                         {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <CircleX className="mr-1.5 sm:mr-2.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-red-700 dark:text-red-400"/>} {/* Responsive icon and margin */}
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
