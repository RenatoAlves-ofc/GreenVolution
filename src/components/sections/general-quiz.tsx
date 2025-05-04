
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, XCircle, HelpCircle, Brain, Loader2, Milestone, Recycle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { QuizQuestion } from '@/types/quiz-types';
import { generalQuizQuestions } from '@/data/general-quiz-questions';

const TOTAL_QUESTIONS_IN_QUIZ = 15;

// Helper function to shuffle array and select N items
const shuffleAndSelect = (array: any[], numItems: number): any[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, numItems);
};

// Helper function to format text (bold, italic, underline)
function formatText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}

export function GeneralQuiz() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Shuffle and select questions only once on component mount
  useEffect(() => {
    setQuestions(shuffleAndSelect(generalQuizQuestions, TOTAL_QUESTIONS_IN_QUIZ));
    resetQuizState(); // Ensure clean state on mount/remount within dialog
  }, []);

  const currentQuestion = useMemo(() => {
    return questions[currentQuestionIndex];
  }, [questions, currentQuestionIndex]);


  const handleAnswerSelect = (answer: string) => {
    if (showFeedback || isLoading) return;
    setSelectedAnswer(answer);
  };

  const checkAnswer = () => {
    if (!selectedAnswer || !currentQuestion) return;
    setIsLoading(true);
    // Simulate checking answer
    setTimeout(() => {
      setShowFeedback(true);
      if (selectedAnswer === currentQuestion.correctAnswer) {
        setScore(prev => prev + 1);
      }
      setIsLoading(false);
    }, 300);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuizState = () => {
     // Reshuffle questions when resetting
    setQuestions(shuffleAndSelect(generalQuizQuestions, TOTAL_QUESTIONS_IN_QUIZ));
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setQuizComplete(false);
    setScore(0);
  };

  const progressValue = questions.length > 0 ? ((currentQuestionIndex + (showFeedback || quizComplete ? 1: 0)) / questions.length) * 100 : 0;

  if (questions.length === 0) {
    // Optional: Loading state while questions are being selected initially
    return (
       <div className="flex justify-center items-center h-40">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="ml-2 text-muted-foreground">Carregando Quiz...</p>
       </div>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;

  return (
    <div className="w-full">
      <Card className="border-accent/50">
        <CardHeader>
          <CardTitle as="h4" className="text-lg font-semibold text-accent flex items-center gap-2">
            <HelpCircle size={18} /> Quiz Geral - {TOTAL_QUESTIONS_IN_QUIZ} Perguntas
          </CardTitle>
          <CardDescription>
            Teste seus conhecimentos gerais sobre os grupos vegetais!
          </CardDescription>
           {/* Progress Bar */}
           <div className="pt-2">
             <Progress value={progressValue} className="w-full h-2" />
             <p className="text-xs text-muted-foreground text-right mt-1">
                Pergunta {Math.min(currentQuestionIndex + 1, questions.length)} de {questions.length}
             </p>
          </div>
        </CardHeader>

        <CardContent>
          {!quizComplete && currentQuestion ? (
            <div className="space-y-4">
              <p className="font-medium text-base">
                {currentQuestionIndex + 1}. <span dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.question) }} />
              </p>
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
                    {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-2 h-4 w-4 text-green-700 dark:text-green-400 shrink-0" />}
                    {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-2 h-4 w-4 text-red-700 dark:text-red-400 shrink-0" />}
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
                  {currentQuestion.explanation && <p className="text-xs opacity-90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.explanation) }} />}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-4 py-6 animate-fade-in">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
              <p className="text-xl font-semibold">Quiz Completo!</p>
              <p className="text-muted-foreground">
                Você acertou <strong className="font-semibold text-foreground">{score}</strong> de <strong className="font-semibold text-foreground">{questions.length}</strong> perguntas.
              </p>
              <Button onClick={resetQuizState} variant="outline">
                <Recycle className="mr-2 h-4 w-4" />
                Jogar Novamente
              </Button>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-end border-t pt-4 mt-4 min-h-[60px]">
          {!quizComplete && !showFeedback && (
            <Button onClick={checkAnswer} disabled={!selectedAnswer || isLoading} className="min-w-[120px]">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
              Verificar
            </Button>
          )}
          {!quizComplete && showFeedback && (
            <Button onClick={nextQuestion} className="min-w-[120px]" variant="secondary">
              {currentQuestionIndex < questions.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
              <Milestone className="ml-2 h-4 w-4" />
            </Button>
          )}
           {quizComplete && (
              <Button onClick={resetQuizState} variant="outline">
                <Recycle className="mr-2 h-4 w-4"/>
                Jogar Novamente
              </Button>
           )}
        </CardFooter>
      </Card>
    </div>
  );
}
