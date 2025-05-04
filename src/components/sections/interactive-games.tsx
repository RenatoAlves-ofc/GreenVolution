import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gamepad2, Brain, Workflow, XCircle } from 'lucide-react'; // Added XCircle
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { GeneralQuiz } from './general-quiz';
import { EvolutionCycleGame } from './evolution-cycle-game';

type GameInfo = {
  title: string;
  description: string;
  icon: React.ElementType;
  link?: string;
  component?: React.ElementType;
};

const gamesData: GameInfo[] = [
  {
    title: 'Quiz Geral de Identificação',
    description: 'Teste seus conhecimentos identificando a qual <strong class="font-semibold text-foreground">grupo</strong> pertence cada planta em um <i class="text-foreground/90">desafio completo</i>.',
    icon: Brain,
    component: GeneralQuiz,
  },
  {
    title: 'Jogo do Ciclo Evolutivo',
    description: 'Organize os <strong class="font-semibold text-foreground">marcos evolutivos</strong> das plantas na <i class="text-foreground/90">ordem correta</i>.',
    icon: Workflow,
    component: EvolutionCycleGame,
  },
];

export function InteractiveGames() {
  return (
    <section id="games" className="py-16 md:py-24 bg-gradient-to-b from-background via-secondary/10 to-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
           <Gamepad2 className="w-12 h-12 mx-auto text-accent mb-4" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            Jogos <u className="decoration-accent decoration-2 underline-offset-4">Interativos Educativos</u>
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Aprenda sobre plantas de forma <strong className="font-semibold text-foreground">divertida</strong> e <i className="text-foreground/90">desafiadora</i>!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"> {/* Reduced max-width */}
          {gamesData.map((game, index) => (
            <Card
              key={index}
              className={cn(
                  "flex flex-col items-center text-center p-6 shadow-md bg-card transition-all duration-300 ease-in-out group",
                  "hover:shadow-lg hover:-translate-y-1 hover:border-primary/40 border border-transparent" // Adjusted hover effect
              )}
            >
              <CardHeader className="p-0 mb-4">
                 <div className="p-3 rounded-full bg-accent text-accent-foreground mb-3 inline-block transition-transform duration-300 group-hover:scale-105"> {/* Smaller scale */}
                    <game.icon className="w-8 h-8" />
                 </div>
                <CardTitle as="h3" className="text-xl font-semibold">{game.title}</CardTitle> {/* Use h3 */}
              </CardHeader>
              <CardContent className="flex-grow">
                {/* Use prose for consistent formatting */}
                <div className="text-base text-foreground/90 prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: game.description }}/>
              </CardContent>

               {/* Conditional rendering with Dialog */}
               {game.component ? (
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="default" className="mt-5 bg-primary hover:bg-primary/90 transition-transform duration-200 hover:scale-105 active:scale-100"> {/* Adjust timing */}
                        Jogar Agora
                     </Button>
                   </DialogTrigger>
                   <DialogContent className="sm:max-w-xl md:max-w-2xl lg:max-w-3xl max-h-[90svh] flex flex-col p-0">
                     <DialogHeader className="p-6 pb-4 border-b sticky top-0 bg-background z-10 flex flex-row justify-between items-center"> {/* Use flex for alignment */}
                       <div>
                         <DialogTitle className="text-2xl text-primary">{game.title}</DialogTitle>
                         <DialogDescription className="mt-1">Teste seus conhecimentos!</DialogDescription> {/* Added margin */}
                       </div>
                       {/* Explicit Close Button */}
                       <DialogClose asChild>
                          <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                            <XCircle className="h-5 w-5" />
                            <span className="sr-only">Fechar</span>
                          </Button>
                       </DialogClose>
                     </DialogHeader>
                     <div className="flex-grow overflow-y-auto p-6">
                        <game.component />
                     </div>
                   </DialogContent>
                 </Dialog>
               ) : game.link ? ( // Fallback for external links if needed later
                 <Button asChild variant="default" className="mt-5 bg-primary hover:bg-primary/90 transition-transform duration-200 hover:scale-105 active:scale-100">
                    <Link href={game.link}>Jogar Agora</Link>
                 </Button>
               ) : (
                 <Button disabled variant="secondary" className="mt-5 cursor-not-allowed">
                    Em Breve
                 </Button>
               )}
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-10"> {/* Increased margin */}
            Nossos jogos são projetados para serem educativos e divertidos. Fique atento às novidades!
         </p>
      </div>
    </section>
  );
}