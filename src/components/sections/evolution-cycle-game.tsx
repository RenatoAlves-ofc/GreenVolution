
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'; // Added CardFooter
import { CheckCircle, XCircle, HelpCircle, Brain, Loader2, Milestone, Recycle, ArrowUp, ArrowDown, Shuffle, Workflow } from 'lucide-react'; // Imported Workflow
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
    description: 'Desenvolvimento de flores e frutos, levando à grande diversificação.', // Corrected typo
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
        <CardHeader className="p-4 sm:p-6"> {/* Responsive padding */}
          <CardTitle as="h4" className="text-base sm:text-lg font-semibold text-accent flex items-center gap-2"> {/* Responsive text size */}
            <Workflow size={18} /> Jogo do Ciclo Evolutivo
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm"> {/* Responsive text size */}
            Organize os marcos evolutivos das plantas na ordem correta, do mais antigo para o mais recente.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-4 sm:p-6 pt-0"> {/* Responsive padding */}
          {!gameComplete ? (
            <div className="space-y-2 sm:space-y-3"> {/* Responsive spacing */}
              {currentOrder.map((event, index) => (
                <Card
                  key={event.id}
                  className={cn(
                    "flex items-center justify-between p-2.5 sm:p-3 transition-all duration-200 ease-in-out", // Responsive padding
                    showFeedback && (event.correctOrder === index ? "border-green-400 bg-green-50 dark:bg-green-900/20" : "border-red-400 bg-red-50 dark:bg-red-900/20"),
                    isLoading && "opacity-70 cursor-not-allowed"
                  )}
                >
                  <div className="flex items-center gap-2 sm:gap-3"> {/* Responsive gap */}
                     <span className={cn(
                         "text-xs sm:text-sm font-medium text-muted-foreground w-4 sm:w-5 text-center", // Responsive width and text size
                         showFeedback && (event.correctOrder === index ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300")
                     )}>
                        {index + 1}.
                     </span>
                     <div>
                       <p className="font-medium text-sm sm:text-base">{event.title} <span className="text-xs sm:text-sm text-muted-foreground">({event.group})</span></p> {/* Responsive text size */}
                       <p className="text-xs sm:text-sm text-foreground/80">{event.description}</p> {/* Responsive text size */}
                     </div>
                  </div>
                  <div className="flex gap-0.5 sm:gap-1"> {/* Responsive gap */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveItem(index, 'up')}
                      disabled={index === 0 || showFeedback || isLoading}
                      className="h-6 w-6 sm:h-7 sm:w-7 text-muted-foreground hover:bg-accent/10 hover:text-accent" // Responsive size
                    >
                      <ArrowUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {/* Responsive icon size */}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => moveItem(index, 'down')}
                      disabled={index === currentOrder.length - 1 || showFeedback || isLoading}
                       className="h-6 w-6 sm:h-7 sm:w-7 text-muted-foreground hover:bg-accent/10 hover:text-accent" // Responsive size
                    >
                      <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {/* Responsive icon size */}
                    </Button>
                  </div>
                </Card>
              ))}
              {showFeedback && !isCorrectOrder && ( // Show feedback only if incorrect here, correct handled by gameComplete state
                <div className={cn(
                  "text-xs sm:text-sm p-2.5 sm:p-3 rounded border mt-3 sm:mt-4 text-center animate-fade-in", // Responsive padding, margin, text size
                   "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300"
                )}>

                     <p className="font-medium flex items-center justify-center gap-1"><XCircle size={14} className="sm:size-16"/> Ordem incorreta. Tente reorganizar!</p> {/* Responsive icon size */}

                </div>
              )}
            </div>
          ) : (
             // Game Complete State
             <div className="text-center space-y-3 sm:space-y-4 py-4 sm:py-6 animate-fade-in"> {/* Responsive spacing and padding */}
               <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-500 mx-auto" /> {/* Responsive size */}
               <p className="text-lg sm:text-xl font-semibold">Parabéns! Você organizou a evolução corretamente!</p> {/* Responsive text size */}
               <p className="text-sm sm:text-base text-muted-foreground"> {/* Responsive text size */}
                 Você demonstrou um ótimo entendimento da jornada evolutiva das plantas.
               </p>
               <Button onClick={resetGame} variant="outline" size="sm"> {/* Use smaller button */}
                 <Recycle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" /> {/* Responsive icon and margin */}
                 Jogar Novamente
               </Button>
             </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row justify-between border-t pt-3 sm:pt-4 mt-3 sm:mt-4 min-h-[auto] sm:min-h-[60px] p-4 sm:p-6 gap-2 sm:gap-0"> {/* Responsive padding, spacing, height */}
           <Button onClick={resetGame} variant="outline" disabled={isLoading} size="sm"> {/* Responsive size */}
             <Shuffle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" /> Reiniciar {/* Responsive icon and margin */}
           </Button>
          {!gameComplete ? (
            <Button onClick={checkOrder} disabled={isLoading} className="min-w-[100px] sm:min-w-[120px] w-full sm:w-auto" size="sm"> {/* Responsive min-width and size */}
              {isLoading ? <Loader2 className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4 animate-spin" /> : <CheckCircle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />} {/* Responsive icon and margin */}
              Verificar Ordem
            </Button>
          ) : (
             <Button onClick={resetGame} variant="outline" size="sm"> {/* Responsive size */}
                <Recycle className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4"/> {/* Responsive icon and margin */}
                Jogar Novamente
              </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
