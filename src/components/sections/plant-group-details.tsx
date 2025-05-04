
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
            // console.log("Ignoring click after drag");
            return;
        }
        // console.log("Handling step click:", index);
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
                 if (mostVisibleEntry && maxRatio > 0.4) { // Require 40% visibility threshold
                     const stepIndex = parseInt(mostVisibleEntry.target.getAttribute('data-step-index') || '0', 10);
                     setVisibleStep(prev => prev !== stepIndex ? stepIndex : prev);
                 }
            },
            {
                 // Increased threshold array for more granular visibility checks
                 threshold: [0.4, 0.6, 0.8, 1.0],
                 root: scrollContainerRef.current,
                 // Reduced rootMargin slightly to ensure focus is more central
                 rootMargin: "0px -30% 0px -30%"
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
    }, [groupId, steps]); // Re-run observer setup if groupId or steps change

    // --- Dragging Logic ---
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!scrollContainerRef.current) return;
        // e.preventDefault(); // Prevent default drag behavior ONLY if needed, might interfere with selection
        setIsDragging(true);
        setHasDragged(false); // Reset drag tracker on new mousedown
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
        setScrollLeftStart(scrollContainerRef.current.scrollLeft);
        scrollContainerRef.current.style.cursor = 'grabbing';
        scrollContainerRef.current.style.userSelect = 'none'; // Prevent text selection
        // console.log("Mouse Down");
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging || !scrollContainerRef.current) return;
        e.preventDefault(); // Prevent default during move to avoid text selection etc.
        setHasDragged(true); // Mark that a drag is happening
        const x = e.pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startX) * 1.5; // Adjust multiplier for scroll speed
        scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
        // console.log("Mouse Move, scrollLeft:", scrollContainerRef.current.scrollLeft);
    };

    const handleMouseUpOrLeave = () => {
         if (!scrollContainerRef.current) return;
         if (isDragging) {
             setIsDragging(false);
             scrollContainerRef.current.style.cursor = 'grab';
             scrollContainerRef.current.style.userSelect = ''; // Re-enable text selection
             // console.log("Mouse Up/Leave");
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
             <div className="flex items-stretch space-x-3 md:space-x-4 relative py-4 min-w-max px-6 md:px-8 select-none">
                {steps.map((step, index) => (
                    <React.Fragment key={`${groupId}-${step.stepNumber}`}>
                        <div
                            ref={el => stepRefs.current[index] = el}
                            id={`step-${groupId}-${index}`}
                            className={cn(
                                `life-cycle-step-${groupId}`,
                                "flex flex-col items-center text-center p-4 rounded-lg border-2 shadow-sm bg-card min-w-[180px] sm:min-w-[200px] transition-all duration-300 ease-in-out transform flex-shrink-0",
                                // Active state: Slightly larger scale, full opacity, strong border
                                index === visibleStep
                                    ? 'scale-105 opacity-100 shadow-lg border-primary/90'
                                    // Inactive state: Slightly smaller scale, reduced opacity, subtle border, full opacity on hover
                                    : 'scale-98 opacity-85 border-border/40 hover:opacity-100 hover:shadow-md hover:border-primary/40',
                                // Change cursor only on non-active steps to indicate clickability
                                index !== visibleStep ? 'cursor-pointer' : 'cursor-default',
                                // Prevent pointer events during drag to avoid issues
                                // isDragging && 'pointer-events-none' // Re-evaluate if needed, might block observer
                            )}
                            data-step-index={index}
                             // Use onClick for click handling
                             onClick={() => handleStepClick(index)}
                        >
                            <step.icon className={cn(
                                "w-8 h-8 mb-2.5 transition-colors duration-300",
                                index === visibleStep ? step.color || 'text-primary' : 'text-muted-foreground'
                            )} />
                            <p className={cn(
                                "text-sm font-semibold mb-1.5 flex-grow transition-colors duration-300",
                                index === visibleStep ? 'text-foreground' : 'text-muted-foreground'
                            )}>{step.title}</p>
                            <p className={cn(
                                "text-xs transition-colors duration-300",
                                index === visibleStep ? 'text-muted-foreground' : 'text-muted-foreground/80' // Slightly lighter for inactive
                            )}>{step.description}</p>
                        </div>
                        {/* Arrow animation */}
                        {index < steps.length - 1 && (
                            <div className="flex items-center justify-center flex-shrink-0 px-1">
                                <ArrowRight className={cn(
                                    "w-5 h-5 text-accent/80 shrink-0 transition-all duration-500 ease-in-out",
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
    <div className="space-y-6 p-1 md:p-2">
      <Tabs defaultValue="introducao" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-6 h-auto flex-wrap justify-center sm:h-10 gap-1.5 bg-muted/70">
          <TabsTrigger value="introducao" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Introdução</TabsTrigger>
          <TabsTrigger value="reproducao" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Reprodução e Ciclo</TabsTrigger>
          <TabsTrigger value="morfologia" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Morfologia</TabsTrigger>
          <TabsTrigger value="ecologia" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Ecologia</TabsTrigger>
          <TabsTrigger value="importancia" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Importância</TabsTrigger>
          <TabsTrigger value="curiosidades" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Curiosidades</TabsTrigger>
          <TabsTrigger value="quiz" className="text-xs sm:text-sm flex-1 py-2 data-[state=active]:bg-card data-[state=active]:shadow-md">Quiz</TabsTrigger>
        </TabsList>

        {/* Introduction */}
        <TabsContent value="introducao">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><BookOpen size={18}/> Introdução Detalhada</CardTitle>
                <CardDescription className="italic">{group.scientificName}</CardDescription>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                {group.details.introduction.split('\n').map((paragraph, index) => (
                  paragraph.trim() ? <p key={index} className="mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* Reproduction & Life Cycle */}
        <TabsContent value="reproducao">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Recycle size={18}/> Reprodução e Ciclo de Vida</CardTitle>
                <CardDescription>Visualize as etapas do ciclo de vida de {group.commonName}. Clique, arraste ou use scroll horizontal para navegar.</CardDescription> {/* Updated description */}
             </CardHeader>
             <CardContent>
                <LifeCycleTimeline steps={group.details.lifeCycleSteps} groupId={group.id} /> {/* Pass groupId */}
                 <details className="mt-6 prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                    <summary className="cursor-pointer text-primary hover:underline font-medium">Ver Descrição Detalhada do Ciclo</summary>
                    <div className="mt-3 space-y-3 border-l-2 border-border pl-4">
                        {group.details.reproduction.split('\n').map((paragraph, index) => (
                            paragraph.trim() ? <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                         ))}
                    </div>
                 </details>
             </CardContent>
          </Card>
        </TabsContent>

        {/* Morphology */}
        <TabsContent value="morfologia">
          <Card className="border-primary/30 bg-card animate-fade-in">
            <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Dna size={18}/> Anatomia & Morfologia</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-4">
                 {group.details.anatomy.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? <p key={index} className="mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                 ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Ecology */}
        <TabsContent value="ecologia">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><MapPin size={18}/> Ecologia e Distribuição</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-6">
                 <div>
                    <h5 className="font-semibold text-foreground mb-2 flex items-center gap-1.5"><MapPin size={16} className="text-muted-foreground"/> Distribuição:</h5>
                    <p className="ml-1" dangerouslySetInnerHTML={{ __html: formatText(group.details.ecology.distribution) }} />
                 </div>
                <div>
                    <h5 className="font-semibold text-foreground mb-2 flex items-center gap-1.5"><Leaf size={16} className="text-muted-foreground"/> Funções Ecológicas:</h5>
                    <ul className="list-disc list-outside space-y-2 pl-6">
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
             <CardHeader>
                 <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Users size={18}/> Importância Biológica e Cultural</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-4">
                  {group.details.importance.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? <p key={index} className="mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                  ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* Curiosities */}
        <TabsContent value="curiosidades">
          <Card className="border-primary/30 bg-card animate-fade-in">
             <CardHeader>
                 <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Lightbulb size={18}/> Curiosidades e Fatos Rápidos</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                 <ul className="list-disc list-outside space-y-3 pl-6">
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
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-accent flex items-center gap-2"><HelpCircle size={18}/> MiniQuiz Interativo</CardTitle>
                <CardDescription>Teste seus conhecimentos sobre <strong className="font-semibold">{group.commonName}</strong>!</CardDescription>
             </CardHeader>
            <CardContent>
              {!quizComplete && currentQuestion ? (
                <div className="space-y-5">
                  <p className="font-medium text-base" dangerouslySetInnerHTML={{ __html: `${currentQuestionIndex + 1}. ${formatText(currentQuestion.question)}`}}/>
                  <div className="space-y-2.5">
                    {currentQuestion.options.map((option) => (
                      <Button
                        key={option}
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left h-auto py-3 px-4 text-sm",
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
                         {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-2.5 h-4 w-4 text-green-700 dark:text-green-400 shrink-0"/>}
                         {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-2.5 h-4 w-4 text-red-700 dark:text-red-400 shrink-0"/>}
                         {/* Use a placeholder div for consistent alignment when no icon is shown */}
                         {!showFeedback && <div className="mr-2.5 h-4 w-4 shrink-0" />}

                        <span dangerouslySetInnerHTML={{ __html: formatText(option) }}/>
                      </Button>
                    ))}
                  </div>
                  {showFeedback && (
                    <div className={cn(
                      "text-sm p-3.5 rounded-md border mt-5 flex flex-col gap-1.5 animate-fade-in",
                      isCorrect ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                    )}>
                       <p className="font-medium">
                           {isCorrect ? <strong className="font-semibold">Correto!</strong> : <> <strong className="font-semibold">Incorreto.</strong> A resposta correta é: <em className="text-current/90 font-medium not-italic" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.correctAnswer) }}/></>} {/* Use <em> with not-italic */}
                       </p>
                       {currentQuestion.explanation && <p className="text-xs opacity-90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.explanation) }}/>}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-5 py-8 animate-fade-in">
                  <CheckCircle className="w-14 h-14 text-green-500 mx-auto"/>
                  <p className="text-xl font-semibold">Quiz Completo!</p>
                  <p className="text-muted-foreground">Você acertou <strong className="font-semibold text-foreground">{score}</strong> de <strong className="font-semibold text-foreground">{group.details.quiz.length}</strong> perguntas.</p>
                  <Button onClick={resetQuiz} variant="outline" size="sm">
                      <Recycle className="mr-2 h-4 w-4"/>
                      Tentar Novamente
                  </Button>
                </div>
              )}
            </CardContent>
             <CardFooter className="flex justify-end border-t pt-4 mt-4 min-h-[60px] bg-muted/30">
                {!quizComplete && !showFeedback && (
                    <Button onClick={checkAnswer} disabled={!selectedAnswer || isLoading} className="min-w-[120px]">
                       {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <CheckCircle className="mr-2 h-4 w-4"/>}
                        Verificar
                    </Button>
                )}
                {!quizComplete && showFeedback && (
                     <Button onClick={nextQuestion} className="min-w-[120px]" variant="secondary">
                         {currentQuestionIndex < group.details.quiz.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
                         <Milestone className="ml-2 h-4 w-4"/>
                     </Button>
                )}
                 {quizComplete && (
                    <Button onClick={resetQuiz} variant="outline" size="sm">
                        <Recycle className="mr-2 h-4 w-4"/>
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

    