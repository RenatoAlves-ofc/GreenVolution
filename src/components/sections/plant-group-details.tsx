
'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, HelpCircle, XCircle, Lightbulb, Atom, Recycle, MapPin, Users, Dna } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PlantGroupData, QuizQuestion } from '@/types/plant-group-types'; // Import types

interface PlantGroupDetailsProps {
  group: PlantGroupData;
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
    <div className="space-y-6 p-2">
      {/* 1. Introdução Detalhada */}
      <section className="prose prose-sm sm:prose dark:prose-invert max-w-none bg-muted/30 p-4 rounded-lg border border-border/50">
        <h3 className="text-lg font-semibold text-primary mb-2 flex items-center gap-2"><Atom size={18}/> Introdução Expandida</h3>
        {group.details.introduction.split('\n').map((paragraph, index) => (
          <p key={index} className="mb-3 last:mb-0">{paragraph}</p>
        ))}
      </section>

      <Tabs defaultValue="morfologia" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 mb-4">
          <TabsTrigger value="morfologia">Morfologia</TabsTrigger>
          <TabsTrigger value="reproducao">Reprodução</TabsTrigger>
          <TabsTrigger value="ecologia">Ecologia</TabsTrigger>
          <TabsTrigger value="curiosidades">Curiosidades</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
        </TabsList>

        {/* 2. Anatomia & Morfologia */}
        <TabsContent value="morfologia" className="prose prose-sm sm:prose dark:prose-invert max-w-none">
          <Card>
            <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Dna size={18}/> Anatomia & Morfologia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                 {group.details.anatomy.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-3 last:mb-0">{paragraph}</p>
                 ))}
                 {/* Placeholder for future table */}
                 {/* <p className="text-xs italic text-muted-foreground">(Tabela comparativa a ser adicionada)</p> */}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. Reprodução e Ciclo de Vida */}
        <TabsContent value="reproducao" className="prose prose-sm sm:prose dark:prose-invert max-w-none">
          <Card>
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Recycle size={18}/> Reprodução e Ciclo de Vida</CardTitle>
             </CardHeader>
             <CardContent className="space-y-3">
                {group.details.reproduction.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-3 last:mb-0">{paragraph}</p>
                 ))}
                {/* Placeholder for future animation button */}
                {/* <Button variant="outline" size="sm" disabled>Ver Animação (Em breve)</Button> */}
             </CardContent>
          </Card>
        </TabsContent>

        {/* 4. Ecologia e Distribuição */}
        <TabsContent value="ecologia" className="prose prose-sm sm:prose dark:prose-invert max-w-none">
          <Card>
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><MapPin size={18}/> Ecologia e Distribuição</CardTitle>
             </CardHeader>
             <CardContent className="space-y-3">
                <p>{group.details.ecology.distribution}</p>
                <div>
                    <h4 className="font-medium text-foreground mb-1">Funções Ecológicas:</h4>
                    <ul className="list-disc list-inside space-y-1">
                    {group.details.ecology.ecologicalFunctions.map((func, index) => (
                        <li key={index}>{func}</li>
                    ))}
                    </ul>
                </div>
             </CardContent>
          </Card>
        </TabsContent>

        {/* 5. Curiosidades & Fatos Rápidos + Importância */}
        <TabsContent value="curiosidades" className="prose prose-sm sm:prose dark:prose-invert max-w-none">
          <Card>
             <CardHeader>
                 <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><Lightbulb size={18}/> Curiosidades e Importância</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-1"><Users size={16}/> Importância Biológica e Cultural:</h4>
                    {group.details.importance.split('\n').map((paragraph, index) => (
                        <p key={index} className="mb-2 last:mb-0">{paragraph}</p>
                    ))}
                 </div>
                 <div>
                    <h4 className="font-medium text-foreground mb-2">Fatos Rápidos:</h4>
                    <ul className="list-disc list-inside space-y-1">
                    {group.details.curiosities.map((fact, index) => (
                        <li key={index}>{fact}</li>
                    ))}
                    </ul>
                 </div>
             </CardContent>
          </Card>
        </TabsContent>

        {/* 7. MiniQuiz Interativo */}
        <TabsContent value="quiz">
          <Card>
             <CardHeader>
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2"><HelpCircle size={18}/> MiniQuiz</CardTitle>
             </CardHeader>
            <CardContent>
              {!quizComplete ? (
                <div className="space-y-4">
                  <p className="font-medium">{currentQuestionIndex + 1}. {currentQuestion.question}</p>
                  <div className="space-y-2">
                    {currentQuestion.options.map((option) => (
                      <Button
                        key={option}
                        variant={selectedAnswer === option ? "default" : "outline"}
                        className={cn(
                            "w-full justify-start text-left h-auto py-2",
                            showFeedback && option === currentQuestion.correctAnswer && "bg-green-200 border-green-400 text-green-900 hover:bg-green-200",
                            showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && "bg-red-200 border-red-400 text-red-900 hover:bg-red-200",
                            showFeedback && "cursor-not-allowed"
                        )}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={showFeedback}
                      >
                         {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-2 h-4 w-4"/>}
                         {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-2 h-4 w-4"/>}
                        {option}
                      </Button>
                    ))}
                  </div>
                  {showFeedback && (
                    <p className={cn(
                      "text-sm font-medium p-2 rounded",
                      isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    )}>
                      {isCorrect ? "Correto!" : `Incorreto. A resposta correta é: ${currentQuestion.correctAnswer}`}
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <p className="text-xl font-semibold">Quiz Completo!</p>
                  <p>Você acertou {score} de {group.details.quiz.length} perguntas.</p>
                  <Button onClick={resetQuiz}>Tentar Novamente</Button>
                </div>
              )}
            </CardContent>
             <CardFooter className="flex justify-end">
                {!quizComplete && !showFeedback && (
                    <Button onClick={checkAnswer} disabled={!selectedAnswer}>Verificar Resposta</Button>
                )}
                {!quizComplete && showFeedback && (
                     <Button onClick={nextQuestion}>
                         {currentQuestionIndex < group.details.quiz.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
                     </Button>
                )}
             </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
