
'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, HelpCircle, XCircle, Lightbulb, Atom, Recycle, MapPin, Users, Dna, Info, Milestone, Leaf, Brain, Loader2 } from 'lucide-react'; // Added Loader2
import { cn } from '@/lib/utils';
import type { PlantGroupData } from '@/types/plant-group-types'; // Import types

interface PlantGroupDetailsProps {
  group: PlantGroupData;
}

// Helper function to format text remains the same
function formatText(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}

export function PlantGroupDetails({ group }: PlantGroupDetailsProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false); // Added loading state for quiz check

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback || isLoading) return;
    setSelectedAnswer(answer);
  };

  const checkAnswer = () => {
    if (!selectedAnswer) return;
    setIsLoading(true); // Start loading
    // Simulate checking answer (replace with actual async check if needed)
    setTimeout(() => {
        setShowFeedback(true);
        if (selectedAnswer === group.details.quiz[currentQuestionIndex].correctAnswer) {
        setScore(prev => prev + 1);
        }
        setIsLoading(false); // End loading
    }, 300); // Simulate network delay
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

  const currentQuestion = group.details.quiz[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="space-y-6 p-1 md:p-2">
      <Tabs defaultValue="introducao" className="w-full">
        {/* Adjusted TabsList for better wrapping and spacing on smaller screens */}
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-4 h-auto flex-wrap justify-center sm:h-10 gap-1">
          <TabsTrigger value="introducao" className="text-xs sm:text-sm flex-1">Introdução</TabsTrigger>
          <TabsTrigger value="morfologia" className="text-xs sm:text-sm flex-1">Morfologia</TabsTrigger>
          <TabsTrigger value="reproducao" className="text-xs sm:text-sm flex-1">Reprodução</TabsTrigger>
          <TabsTrigger value="ecologia" className="text-xs sm:text-sm flex-1">Ecologia</TabsTrigger>
          <TabsTrigger value="importancia" className="text-xs sm:text-sm flex-1">Importância</TabsTrigger>
          <TabsTrigger value="curiosidades" className="text-xs sm:text-sm flex-1">Curiosidades</TabsTrigger>
          <TabsTrigger value="quiz" className="text-xs sm:text-sm flex-1">Quiz</TabsTrigger>
        </TabsList>

        {/* Introdução */}
        <TabsContent value="introducao">
          <Card className="border-primary/30">
             <CardHeader>
                {/* Use h4 for CardTitle within tabs for better hierarchy */}
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Info size={18}/> Introdução Detalhada</CardTitle>
                <CardDescription><i className="text-muted-foreground">{group.scientificName}</i></CardDescription>
             </CardHeader>
             {/* Apply prose classes for consistent typography */}
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none">
                {group.details.introduction.split('\n').map((paragraph, index) => (
                  paragraph.trim() ? <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} /> : null
                ))}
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

        {/* Reprodução */}
        <TabsContent value="reproducao">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle as="h4" className="text-lg font-semibold text-primary flex items-center gap-2"><Recycle size={18}/> Reprodução e Ciclo de Vida</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-3">
                {group.details.reproduction.split('\n').map((paragraph, index) => (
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
             {/* Use prose for consistent list styling */}
             <CardContent className="prose prose-sm sm:prose-base dark:prose-invert max-w-none space-y-4">
                 <div>
                    <h5 className="font-medium text-foreground mb-1 flex items-center gap-1.5"><MapPin size={16} className="text-muted-foreground"/> <strong className="font-semibold">Distribuição:</strong></h5>
                    <p dangerouslySetInnerHTML={{ __html: formatText(group.details.ecology.distribution) }} />
                 </div>
                <div>
                    <h5 className="font-medium text-foreground mb-1 flex items-center gap-1.5"><Leaf size={16} className="text-muted-foreground"/> <strong className="font-semibold">Funções Ecológicas:</strong></h5>
                    <ul className="list-disc list-outside space-y-1 pl-5"> {/* Adjusted list styling */}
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
                 <ul className="list-disc list-outside space-y-2 pl-5"> {/* Adjusted list styling */}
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
              {!quizComplete ? (
                <div className="space-y-4">
                  <p className="font-medium text-base">{currentQuestionIndex + 1}. {currentQuestion.question}</p>
                  <div className="space-y-2">
                    {currentQuestion.options.map((option) => (
                      <Button
                        key={option}
                        variant={selectedAnswer === option && !showFeedback ? "secondary" : "outline"} // Indicate selection clearly
                        className={cn(
                            "w-full justify-start text-left h-auto py-2.5 px-4 text-sm", // Increased vertical padding
                            "transition-all duration-200 ease-in-out", // Smooth transitions
                            selectedAnswer === option && !showFeedback && "ring-2 ring-primary/50", // Ring for selection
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
                         {/* Use opacity to hide/show placeholder for alignment */}
                         {!showFeedback && selectedAnswer !== option && <div className="mr-2 h-4 w-4 opacity-0 shrink-0"></div>}
                        {option}
                      </Button>
                    ))}
                  </div>
                  {showFeedback && (
                    <div className={cn( // Changed to div for better structure
                      "text-sm p-3 rounded border mt-4 flex flex-col gap-1 animate-fade-in", // Added animation
                      isCorrect ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                    )}>
                       <p className="font-medium">
                           {isCorrect ? <strong className="font-semibold">Correto!</strong> : <> <strong className="font-semibold">Incorreto.</strong> A resposta correta é: <i className="text-current/90">{currentQuestion.correctAnswer}</i></>}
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
             <CardFooter className="flex justify-end border-t pt-4 mt-4 min-h-[60px]"> {/* Ensure consistent footer height */}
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
             </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
