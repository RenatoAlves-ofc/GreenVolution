
'use client';

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, HelpCircle, XCircle, Lightbulb, Atom, Recycle, MapPin, Users, Dna, Info, Milestone, Leaf, Brain, Loader2, ArrowRight } from 'lucide-react'; // Added ArrowRight
import { cn } from '@/lib/utils';
import type { PlantGroupData, LifeCycleStep } from '@/types/plant-group-types'; // Import types

interface PlantGroupDetailsProps {
  group: PlantGroupData;
}

// Helper function to format text remains the same
function formatText(text: string): string {
  if (!text) return ''; // Added check for empty or null text
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}

// New component for the Life Cycle Timeline
function LifeCycleTimeline({ steps }: { steps: LifeCycleStep[] }) {
    const [visibleStep, setVisibleStep] = useState(0); // Track the currently visible step for animation

    // Basic scroll animation effect (can be enhanced)
    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const stepIndex = parseInt(entry.target.getAttribute('data-step-index') || '0', 10);
                        // Update visibleStep slightly delayed to allow smooth transition
                        setTimeout(() => setVisibleStep(stepIndex), 100);
                    }
                });
            },
            { threshold: 0.5 } // Trigger when 50% of the item is visible
        );

        const items = document.querySelectorAll('.life-cycle-step');
        items.forEach((item, index) => {
            item.setAttribute('data-step-index', index.toString()); // Add index for tracking
            observer.observe(item);
        });

        return () => items.forEach((item) => observer.unobserve(item));
    }, [steps]); // Re-run effect if steps change (though unlikely here)

    return (
      <div className="w-full overflow-x-auto pb-4"> {/* Allow horizontal scrolling if needed */}
         <div className="flex items-center space-x-2 md:space-x-4 relative py-4">
            {steps.map((step, index) => (
            <React.Fragment key={step.stepNumber}>
                <div
                  className={cn(
                    "life-cycle-step flex flex-col items-center text-center p-4 rounded-lg border border-border/50 shadow-sm bg-card min-w-[150px] transition-all duration-500 ease-in-out transform",
                    // Apply scale/opacity based on visibility relative to `visibleStep`
                    index === visibleStep ? 'scale-105 opacity-100 shadow-lg border-primary/50' : 'scale-95 opacity-70'
                  )}
                  data-step-index={index} // Used by IntersectionObserver
                 >
                    <step.icon className={cn("w-8 h-8 mb-2", step.color || 'text-primary')} />
                    <p className="text-sm font-semibold mb-1">{step.title}</p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                   <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn(
                       "w-6 h-6 text-accent/70 shrink-0 transition-opacity duration-300 ease-in-out",
                        // Fade in arrow when the next step is becoming visible or is visible
                        index < visibleStep ? 'opacity-100' : 'opacity-50'
                      )}>
                      <path d="M2.83398 17H31.1673" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22.6673 8.5L31.1673 17L22.6673 25.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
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

  // Reset quiz state if the group changes (when dialog reopens for a different group)
  useEffect(() => {
    resetQuiz();
  }, [group]);


  const currentQuestion = group.details.quiz[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="space-y-6 p-1 md:p-2">
      <Tabs defaultValue="introducao" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-4 h-auto flex-wrap justify-center sm:h-10 gap-1">
          <TabsTrigger value="introducao" className="text-xs sm:text-sm flex-1">Introdução</TabsTrigger>
          <TabsTrigger value="reproducao" className="text-xs sm:text-sm flex-1">Reprodução e Ciclo</TabsTrigger> {/* Changed Label */}
          <TabsTrigger value="morfologia" className="text-xs sm:text-sm flex-1">Morfologia</TabsTrigger>
          <TabsTrigger value="ecologia" className="text-xs sm:text-sm flex-1">Ecologia</TabsTrigger>
          <TabsTrigger value="importancia" className="text-xs sm:text-sm flex-1">Importância</TabsTrigger>
          <TabsTrigger value="curiosidades" className="text-xs sm:text-sm flex-1">Curiosidades</TabsTrigger>
          <TabsTrigger value="quiz" className="text-xs sm:text-sm flex-1">Quiz</TabsTrigger>
        </TabsList>

        {/* Introdução */}
        <TabsContent value="introducao">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Info size={18}/> Introdução Detalhada</CardTitle>
                <CardDescription><i className="text-muted-foreground">{group.scientificName}</i></CardDescription>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                {group.details.introduction.split('\n').map((paragraph, index) => (
                  paragraph.trim() ? <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* Reprodução (Now uses LifeCycleTimeline) */}
        <TabsContent value="reproducao">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Recycle size={18}/> Reprodução e Ciclo de Vida</CardTitle>
                <CardDescription>Visualize as etapas do ciclo de vida de {group.commonName}.</CardDescription>
             </CardHeader>
             <CardContent>
                {/* Render the new timeline component */}
                <LifeCycleTimeline steps={group.details.lifeCycleSteps} />
                {/* Optionally keep the text description as well, maybe hidden by default or in a sub-section */}
                 <details className="mt-4 prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                    <summary className="cursor-pointer text-primary hover:underline">Ver Descrição Detalhada do Ciclo</summary>
                    <div className="mt-2 space-y-3">
                        {group.details.reproduction.split('\n').map((paragraph, index) => (
                            paragraph.trim() ? <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                         ))}
                    </div>
                 </details>
             </CardContent>
          </Card>
        </TabsContent>

        {/* Morfologia */}
        <TabsContent value="morfologia">
          <Card className="border-primary/30">
            <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Dna size={18}/> Anatomia & Morfologia</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-3">
                 {group.details.anatomy.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                 ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Ecologia */}
        <TabsContent value="ecologia">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><MapPin size={18}/> Ecologia e Distribuição</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-4">
                 <div>
                    <h5 className="font-medium text-foreground mb-1 flex items-center gap-1.5"><MapPin size={16} className="text-muted-foreground"/> <strong className="font-semibold">Distribuição:</strong></h5>
                    <p dangerouslySetInnerHTML={{ __html: formatText(group.details.ecology.distribution) }} />
                 </div>
                <div>
                    <h5 className="font-medium text-foreground mb-1 flex items-center gap-1.5"><Leaf size={16} className="text-muted-foreground"/> <strong className="font-semibold">Funções Ecológicas:</strong></h5>
                    <ul className="list-disc list-outside space-y-1 pl-5">
                        {group.details.ecology.ecologicalFunctions.map((func, index) => (
                             func.trim() ? <li key={index} dangerouslySetInnerHTML={{ __html: formatText(func) }} /> : null
                        ))}
                    </ul>
                </div>
             </CardContent>
          </Card>
        </TabsContent>

         {/* Importância */}
        <TabsContent value="importancia">
          <Card className="border-primary/30">
             <CardHeader>
                 <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Users size={18}/> Importância Biológica e Cultural</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-3">
                  {group.details.importance.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                  ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* Curiosidades */}
        <TabsContent value="curiosidades">
          <Card className="border-primary/30">
             <CardHeader>
                 <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Lightbulb size={18}/> Curiosidades e Fatos Rápidos</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                 <ul className="list-disc list-outside space-y-2 pl-5">
                    {group.details.curiosities.map((fact, index) => (
                         fact.trim() ? <li key={index} dangerouslySetInnerHTML={{ __html: formatText(fact) }} /> : null
                    ))}
                 </ul>
             </CardContent>
          </Card>
        </TabsContent>

        {/* Quiz */}
        <TabsContent value="quiz">
          <Card className="border-accent/50">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-accent flex items-center gap-2"><HelpCircle size={18}/> MiniQuiz Interativo</CardTitle>
                <CardDescription>Teste seus conhecimentos sobre <strong className="font-semibold">{group.commonName}</strong>!</CardDescription>
             </CardHeader>
            <CardContent>
              {!quizComplete && currentQuestion ? (
                <div className="space-y-4">
                  <p className="font-medium text-base" dangerouslySetInnerHTML={{ __html: `${currentQuestionIndex + 1}. ${formatText(currentQuestion.question)}`}}/>
                  <div className="space-y-2">
                    {currentQuestion.options.map((option) => (
                      <Button
                        key={option}
                        variant={selectedAnswer === option && !showFeedback ? "secondary" : "outline"}
                        className={cn(
                            "w-full justify-start text-left h-auto py-2.5 px-4 text-sm",
                            "transition-all duration-200 ease-in-out",
                            selectedAnswer === option && !showFeedback && "ring-2 ring-primary/50",
                            showFeedback && option === currentQuestion.correctAnswer && "bg-green-100 border-green-400 text-green-900 dark:bg-green-900/30 dark:border-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/40",
                            showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && "bg-red-100 border-red-400 text-red-900 dark:bg-red-900/30 dark:border-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/40",
                            (showFeedback || isLoading) && "cursor-not-allowed opacity-80"
                        )}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={showFeedback || isLoading}
                        aria-pressed={selectedAnswer === option}
                      >
                         {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-2 h-4 w-4 text-green-700 dark:text-green-400 shrink-0"/>}
                         {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-2 h-4 w-4 text-red-700 dark:text-red-400 shrink-0"/>}
                         {!showFeedback && selectedAnswer === option && <Brain className="mr-2 h-4 w-4 text-primary/70 shrink-0" />}
                         {!showFeedback && selectedAnswer !== option && <div className="mr-2 h-4 w-4 opacity-0 shrink-0"></div>}
                        <span dangerouslySetInnerHTML={{ __html: formatText(option) }}/>
                      </Button>
                    ))}
                  </div>
                  {showFeedback && (
                    <div className={cn(
                      "text-sm p-3 rounded border mt-4 flex flex-col gap-1 animate-fade-in",
                      isCorrect ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                    )}>
                       <p className="font-medium">
                           {isCorrect ? <strong className="font-semibold">Correto!</strong> : <> <strong className="font-semibold">Incorreto.</strong> A resposta correta é: <i className="text-current/90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.correctAnswer) }}/></>}
                       </p>
                       {currentQuestion.explanation && <p className="text-xs opacity-90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.explanation) }}/>}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-4 py-6 animate-fade-in">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto"/>
                  <p className="text-xl font-semibold">Quiz Completo!</p>
                  <p className="text-muted-foreground">Você acertou <strong className="font-semibold text-foreground">{score}</strong> de <strong className="font-semibold text-foreground">{group.details.quiz.length}</strong> perguntas.</p>
                  <Button onClick={resetQuiz} variant="outline">
                      <Recycle className="mr-2 h-4 w-4"/>
                      Tentar Novamente
                  </Button>
                </div>
              )}
            </CardContent>
             <CardFooter className="flex justify-end border-t pt-4 mt-4 min-h-[60px]">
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
                    <Button onClick={resetQuiz} variant="outline">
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

