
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
        <CardHeader className="p-4 sm:p-6"> {/* Responsive padding */}
          <CardTitle as="h4" className="text-base sm:text-lg font-semibold text-accent flex items-center gap-2"> {/* Responsive text size */}
            <HelpCircle size={18} /> Quiz Geral - {TOTAL_QUESTIONS_IN_QUIZ} Perguntas
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm"> {/* Responsive text size */}
            Teste seus conhecimentos gerais sobre os grupos vegetais!
          </CardDescription>
           {/* Progress Bar */}
           <div className="pt-2">
             <Progress value={progressValue} className="w-full h-1.5 sm:h-2" /> {/* Responsive height */}
             <p className="text-xs text-muted-foreground text-right mt-1">
                Pergunta {Math.min(currentQuestionIndex + 1, questions.length)} de {questions.length}
             </p>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-6 pt-0"> {/* Responsive padding */}
          {!quizComplete && currentQuestion ? (
            <div className="space-y-3 sm:space-y-4"> {/* Responsive spacing */}
              <p className="font-medium text-sm sm:text-base leading-snug"> {/* Responsive text size, snug leading */}
                {currentQuestionIndex + 1}. <span dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.question) }} />
              </p>
              <div className="space-y-2">
                {currentQuestion.options.map((option) => (
                  <Button
                    key={option}
                    variant={selectedAnswer === option && !showFeedback ? "secondary" : "outline"}
                    className={cn(
                      "w-full justify-start text-left h-auto py-2 px-3 sm:py-2.5 sm:px-4 text-xs sm:text-sm leading-snug", // Responsive padding, text size, snug leading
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
                    {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-green-700 dark:text-green-400 shrink-0" />} {/* Responsive icon */}
                    {showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-red-700 dark:text-red-400 shrink-0" />} {/* Responsive icon */}
                    {!showFeedback && selectedAnswer === option && <Brain className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary/70 shrink-0" />} {/* Responsive icon */}
                    {/* Placeholder for alignment */}
                    {!showFeedback && selectedAnswer !== option && !((showFeedback && option === currentQuestion.correctAnswer) || (showFeedback && option === selectedAnswer && option !== currentQuestion.correctAnswer)) && (
                        <div className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 w-4 shrink-0"></div>
                    )}
                    <span dangerouslySetInnerHTML={{ __html: formatText(option) }}/>
                  </Button>
                ))}
              </div>
              {showFeedback && (
                <div className={cn(
                  "text-xs sm:text-sm p-2.5 sm:p-3 rounded border mt-3 sm:mt-4 flex flex-col gap-1 animate-fade-in", // Responsive padding, margin, text size
                  isCorrect ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                            : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                )}>
                  <p className="font-medium">
                    {isCorrect ? <strong className="font-semibold">Correto!</strong> : <> <strong className="font-semibold">Incorreto.</strong> A resposta correta é: <i className="text-current/90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.correctAnswer) }}/></>}
                  </p>
                  {currentQuestion.explanation && <p className="text-[11px] sm:text-xs opacity-90" dangerouslySetInnerHTML={{ __html: formatText(currentQuestion.explanation) }} />} {/* Responsive text size */}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-3 sm:space-y-4 py-4 sm:py-6 animate-fade-in"> {/* Responsive spacing and padding */}
              <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-500 mx-auto" /> {/* Responsive size */}
              <p className="text-lg sm:text-xl font-semibold">Quiz Completo!</p> {/* Responsive text size */}
              <p className="text-sm sm:text-base text-muted-foreground"> {/* Responsive text size */}
                Você acertou <strong className="font-semibold text-foreground">{score}</strong> de <strong className="font-semibold text-foreground">{questions.length}</strong> perguntas.
              </p>
              <Button onClick={resetQuizState} variant="outline" size="sm"> {/* Use smaller button */}
                <Recycle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" /> {/* Responsive icon and margin */}
                Jogar Novamente
              </Button>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row justify-end border-t pt-3 sm:pt-4 mt-3 sm:mt-4 min-h-[auto] sm:min-h-[60px] p-4 sm:p-6 gap-2 sm:gap-0"> {/* Responsive padding, spacing, height */}
          {!quizComplete && !showFeedback && (
            <Button onClick={checkAnswer} disabled={!selectedAnswer || isLoading} className="min-w-[100px] sm:min-w-[120px] w-full sm:w-auto" size="sm"> {/* Responsive width and min-width */}
              {isLoading ? <Loader2 className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4 animate-spin" /> : <CheckCircle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />} {/* Responsive icon and margin */}
              Verificar
            </Button>
          )}
          {!quizComplete && showFeedback && (
            <Button onClick={nextQuestion} className="min-w-[100px] sm:min-w-[120px] w-full sm:w-auto" variant="secondary" size="sm"> {/* Responsive width and min-width */}
              {currentQuestionIndex < questions.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
              <Milestone className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" /> {/* Responsive icon and margin */}
            </Button>
          )}
           {quizComplete && (
              <Button onClick={resetQuizState} variant="outline" size="sm" className="w-full sm:w-auto"> {/* Responsive width */}
                <Recycle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4"/> {/* Responsive icon and margin */}
                Jogar Novamente
              </Button>
           )}
        </CardFooter>
      </Card>
    </div>
  );
}
