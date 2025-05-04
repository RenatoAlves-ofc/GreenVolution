
'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, HelpCircle, XCircle, Lightbulb, Atom, Recycle, MapPin, Users, Dna, Info, Milestone, Leaf, Brain } from 'lucide-react'; // Added more relevant icons
import { cn } from '@/lib/utils';
import type { PlantGroupData } from '@/types/plant-group-types'; // Import types

interface PlantGroupDetailsProps {
  group: PlantGroupData;
}

function formatText(text: string): string {
  // Apply basic formatting (bold, italic, underline)
  // Simple replacements for demonstration; consider a more robust Markdown parser if needed
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') // Bold
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>') // Italic
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>'); // Underline
}

export function PlantGroupDetails({ group }: PlantGroupDetailsProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback) return; // Don't allow changing answer after feedback is shown
    setSelectedAnswer(answer);
  };

  const checkAnswer = () => {
    if (!selectedAnswer) return;
    setShowFeedback(true);
    if (selectedAnswer === group.details.quiz[currentQuestionIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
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
    <div className="space-y-6 p-1 md:p-2"> {/* Reduced padding slightly */}
      {/* 1. Introdução Detalhada - Moved inside the Tabs structure */}
      <Tabs defaultValue="introducao" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-4 h-auto flex-wrap sm:h-10">
          <TabsTrigger value="introducao" className="text-xs sm:text-sm">Introdução</TabsTrigger>
          <TabsTrigger value="morfologia" className="text-xs sm:text-sm">Morfologia</TabsTrigger>
          <TabsTrigger value="reproducao" className="text-xs sm:text-sm">Reprodução</TabsTrigger>
          <TabsTrigger value="ecologia" className="text-xs sm:text-sm">Ecologia</TabsTrigger>
          <TabsTrigger value="importancia" className="text-xs sm:text-sm">Importância</TabsTrigger>
          <TabsTrigger value="curiosidades" className="text-xs sm:text-sm">Curiosidades</TabsTrigger>
          <TabsTrigger value="quiz" className="text-xs sm:text-sm">Quiz</TabsTrigger>
        </TabsList>

         {/* 1. Introdução Detalhada */}
        <TabsContent value="introducao">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Info size={18}/> Introdução Detalhada</CardTitle>
                <CardDescription><i className="text-muted-foreground">{group.scientificName}</i></CardDescription>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose dark:prose-invert max-w-none">
                {group.details.introduction.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} />
                ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* 2. Anatomia & Morfologia */}
        <TabsContent value="morfologia">
          <Card className="border-primary/30">
            <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Dna size={18}/> Anatomia & Morfologia</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm sm:prose dark:prose-invert max-w-none space-y-3">
                 {group.details.anatomy.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} />
                 ))}
                 {/* Placeholder for future table */}
                 {/* <p className="text-xs italic text-muted-foreground">(Tabela comparativa a ser adicionada)</p> */}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. Reprodução e Ciclo de Vida */}
        <TabsContent value="reproducao">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Recycle size={18}/> Reprodução e Ciclo de Vida</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose dark:prose-invert max-w-none space-y-3">
                {group.details.reproduction.split('\n').map((paragraph, index) => (
                    // Handle list items specifically if needed, otherwise render as paragraphs
                     <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} />
                 ))}
                {/* Placeholder for future animation button */}
                {/* <Button variant="outline" size="sm" disabled>Ver Animação (Em breve)</Button> */}
             </CardContent>
          </Card>
        </TabsContent>

        {/* 4. Ecologia e Distribuição */}
        <TabsContent value="ecologia">
          <Card className="border-primary/30">
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><MapPin size={18}/> Ecologia e Distribuição</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose dark:prose-invert max-w-none space-y-4">
                 <div>
                    <h4 className="font-medium text-foreground mb-1 flex items-center gap-1.5"><MapPin size={16} className="text-muted-foreground"/> <strong className="font-semibold">Distribuição:</strong></h4>
                    <p dangerouslySetInnerHTML={{ __html: formatText(group.details.ecology.distribution) }} />
                 </div>
                <div>
                    <h4 className="font-medium text-foreground mb-1 flex items-center gap-1.5"><Leaf size={16} className="text-muted-foreground"/> <strong className="font-semibold">Funções Ecológicas:</strong></h4>
                    <ul className="list-disc list-inside space-y-1 pl-4">
                        {group.details.ecology.ecologicalFunctions.map((func, index) => (
                            <li key={index} dangerouslySetInnerHTML={{ __html: formatText(func) }} />
                        ))}
                    </ul>
                </div>
             </CardContent>
          </Card>
        </TabsContent>

         {/* 5. Importância Biológica e Cultural */}
        <TabsContent value="importancia">
          <Card className="border-primary/30">
             <CardHeader>
                 <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Users size={18}/> Importância Biológica e Cultural</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose dark:prose-invert max-w-none space-y-3">
                  {group.details.importance.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-3 last:mb-0" dangerouslySetInnerHTML={{ __html: formatText(paragraph) }} />
                  ))}
             </CardContent>
          </Card>
        </TabsContent>

        {/* 6. Curiosidades & Fatos Rápidos */}
        <TabsContent value="curiosidades">
          <Card className="border-primary/30">
             <CardHeader>
                 <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Lightbulb size={18}/> Curiosidades e Fatos Rápidos</CardTitle>
             </CardHeader>
             <CardContent className="prose prose-sm sm:prose dark:prose-invert max-w-none">
                 <ul className="list-disc list-inside space-y-2 pl-4">
                    {group.details.curiosities.map((fact, index) => (
                        <li key={index} dangerouslySetInnerHTML={{ __html: formatText(fact) }} />
                    ))}
                 </ul>
             </CardContent>
          </Card>
        </TabsContent>

        {/* 7. MiniQuiz Interativo */}
        <TabsContent value="quiz">
          <Card className="border-accent/50">
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-accent flex items-center gap-2"><HelpCircle size={18}/> MiniQuiz Interativo</CardTitle>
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
                        variant={selectedAnswer === option ? "secondary" : "outline"} // Use secondary for selected but not checked yet
                        className={cn(
                            "w-full justify-start text-left h-auto py-2 px-4 text-sm", // Adjust padding/text size
                            showFeedback && option === currentQuestion.correctAnswer && "bg-green-100 border-green-400 text-green-900 dark:bg-green-900/30 dark:border-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30",
                            showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && "bg-red-100 border-red-400 text-red-900 dark:bg-red-900/30 dark:border-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/30",
                            showFeedback && "cursor-not-allowed opacity-80"
                        )}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={showFeedback}
                        aria-pressed={selectedAnswer === option}
                      >
                         {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-2 h-4 w-4 text-green-700 dark:text-green-400"/>}
                         {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-2 h-4 w-4 text-red-700 dark:text-red-400"/>}
                         {!showFeedback && selectedAnswer === option && <Brain className="mr-2 h-4 w-4 text-primary/70" />} {/* Icon for selected */}
                         {!showFeedback && selectedAnswer !== option && <div className="mr-2 h-4 w-4"></div>} {/* Placeholder for alignment */}
                        {option}
                      </Button>
                    ))}
                  </div>
                  {showFeedback && (
                    <p className={cn(
                      "text-sm font-medium p-3 rounded border mt-4",
                      isCorrect ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                    )}>
                      {isCorrect ? <strong className="font-semibold">Correto!</strong> : <> <strong className="font-semibold">Incorreto.</strong> A resposta correta é: <i className="text-current/90">{currentQuestion.correctAnswer}</i></>}
                       {currentQuestion.explanation && <span className="block mt-1 text-xs opacity-90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.explanation) }}/>}
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-4 py-6">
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
             <CardFooter className="flex justify-end border-t pt-4 mt-4">
                {!quizComplete && !showFeedback && (
                    <Button onClick={checkAnswer} disabled={!selectedAnswer || isLoading} className="min-w-[120px]">
                       {isLoading ? <Milestone className="mr-2 h-4 w-4 animate-spin"/> : <CheckCircle className="mr-2 h-4 w-4"/>}
                        Verificar
                    </Button>
                )}
                {!quizComplete && showFeedback && (
                     <Button onClick={nextQuestion} className="min-w-[120px]">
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
 // Added dummy isLoading state for button feedback demonstration
 const isLoading = false;
