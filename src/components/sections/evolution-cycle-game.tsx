
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, XCircle, HelpCircle, Brain, Loader2, Milestone, Recycle, ArrowUp, ArrowDown, Shuffle } from 'lucide-react';
import { cn } from '@/lib/utils';

// Define the structure for an evolutionary event
type EvolutionEvent = {
  id: number;
  title: string;
  group: string;
  description: string; // Short description for the card
  correctOrder: number; // The correct position in the timeline (0-indexed)
};

// Define the events based on the timeline section data
const allEvolutionEvents: EvolutionEvent[] = [
  {
    id: 1,
    title: 'Origem Aquática',
    group: 'Algas Verdes',
    description: 'Ancestrais aquáticas das plantas terrestres.',
    correctOrder: 0,
  },
  {
    id: 2,
    title: 'Colonização Terrestre',
    group: 'Briófitas',
    description: 'Primeiras plantas a habitar o ambiente terrestre firme.',
    correctOrder: 1,
  },
  {
    id: 3,
    title: 'Surgimento Vascular',
    group: 'Pteridófitas',
    description: 'Desenvolvimento de tecidos condutores (xilema e floema).',
    correctOrder: 2,
  },
  {
    id: 4,
    title: 'Evolução da Semente',
    group: 'Gimnospermas',
    description: 'Surgimento da semente "nua".',
    correctOrder: 3,
  },
  {
    id: 5,
    title: 'Flores e Frutos',
    group: 'Angiospermas',
    description: 'Desenvolvimento de flores e frutos, levando a grande diversificação.',
    correctOrder: 4,
  },
];

// Helper function to shuffle an array (Fisher-Yates algorithm)
const shuffleArray = (array: any[]): any[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
};

export function EvolutionCycleGame() {
  const [currentOrder, setCurrentOrder] = useState<EvolutionEvent[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrectOrder, setIsCorrectOrder] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize with shuffled order on component mount
  useEffect(() => {
    resetGame();
  }, []);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (showFeedback || isLoading) return;
    const newOrder = [...currentOrder];
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex >= 0 && newIndex < newOrder.length) {
      [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]];
      setCurrentOrder(newOrder);
    }
  };

  const checkOrder = () => {
    if (isLoading) return;
    setIsLoading(true);
    // Simulate checking
    setTimeout(() => {
      let correct = true;
      for (let i = 0; i < currentOrder.length; i++) {
        if (currentOrder[i].correctOrder !== i) {
          correct = false;
          break;
        }
      }
      setIsCorrectOrder(correct);
      setShowFeedback(true);
      setGameComplete(correct); // Only mark complete if correct
      setIsLoading(false);
    }, 500);
  };

  const resetGame = () => {
    setCurrentOrder(shuffleArray([...allEvolutionEvents]));
    setShowFeedback(false);
    setIsCorrectOrder(false);
    setGameComplete(false);
    setIsLoading(false);
  };

  return (
    <div className="w-full">
      <Card className="border-accent/50">
        <CardHeader>
          <CardTitle as="h4" className="text-lg font-semibold text-accent flex items-center gap-2">
            <Workflow size={18} /> Jogo do Ciclo Evolutivo
          </CardTitle>
          <CardDescription>
            Organize os marcos evolutivos das plantas na ordem correta, do mais antigo para o mais recente.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {!gameComplete ? (
            <div className="space-y-3">
              {currentOrder.map((event, index) => (
                <Card
                  key={event.id}
                  className={cn(
                    "flex items-center justify-between p-3 transition-all duration-200 ease-in-out",
                    showFeedback && (event.correctOrder === index ? "border-green-400 bg-green-50 dark:bg-green-900/20" : "border-red-400 bg-red-50 dark:bg-red-900/20"),
                    isLoading && "opacity-70 cursor-not-allowed"
                  )}
                >
                  <div className="flex items-center gap-3">
                     <span className={cn(
                         "text-sm font-medium text-muted-foreground w-5 text-center",
                         showFeedback && (event.correctOrder === index ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300")
                     )}>
                        {index + 1}.
                     </span>
                     <div>
                       <p className="font-medium">{event.title} <span className="text-xs text-muted-foreground">({event.group})</span></p>
                       <p className="text-xs text-foreground/80">{event.description}</p>
                     </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveItem(index, 'up')}
                      disabled={index === 0 || showFeedback || isLoading}
                      className="h-7 w-7 text-muted-foreground hover:bg-accent/10 hover:text-accent"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveItem(index, 'down')}
                      disabled={index === currentOrder.length - 1 || showFeedback || isLoading}
                       className="h-7 w-7 text-muted-foreground hover:bg-accent/10 hover:text-accent"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
              {showFeedback && (
                <div className={cn(
                  "text-sm p-3 rounded border mt-4 text-center animate-fade-in",
                  isCorrectOrder ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                 : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                )}>
                  {isCorrectOrder ? (
                     <p className="font-medium flex items-center justify-center gap-1"><CheckCircle size={16}/> Parabéns! A ordem está correta!</p>
                  ) : (
                     <p className="font-medium flex items-center justify-center gap-1"><XCircle size={16}/> Ordem incorreta. Tente reorganizar!</p>
                  )}
                </div>
              )}
            </div>
          ) : (
             // Game Complete State
             <div className="text-center space-y-4 py-6 animate-fade-in">
               <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
               <p className="text-xl font-semibold">Parabéns! Você organizou a evolução corretamente!</p>
               <p className="text-muted-foreground">
                 Você demonstrou um ótimo entendimento da jornada evolutiva das plantas.
               </p>
               <Button onClick={resetGame} variant="outline">
                 <Recycle className="mr-2 h-4 w-4" />
                 Jogar Novamente
               </Button>
             </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between border-t pt-4 mt-4 min-h-[60px]">
           <Button onClick={resetGame} variant="outline" disabled={isLoading}>
             <Shuffle className="mr-2 h-4 w-4" /> Reiniciar
           </Button>
          {!gameComplete ? (
            <Button onClick={checkOrder} disabled={isLoading} className="min-w-[120px]">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
              Verificar Ordem
            </Button>
          ) : (
             <Button onClick={resetGame} variant="outline">
                <Recycle className="mr-2 h-4 w-4"/>
                Jogar Novamente
              </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
