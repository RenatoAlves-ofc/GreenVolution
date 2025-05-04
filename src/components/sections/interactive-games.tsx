
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gamepad2, Brain, Workflow } from 'lucide-react'; // Icons for games
import { cn } from '@/lib/utils';
import Link from 'next/link'; // Import Link for navigation
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from '@/components/ui/dialog'; // Import Dialog components
import { GeneralQuiz } from './general-quiz'; // Import the GeneralQuiz component
import { EvolutionCycleGame } from './evolution-cycle-game'; // Import the new EvolutionCycleGame component

type GameInfo = {
  title: string;
  description: string;
  icon: React.ElementType;
  link?: string; // Keep for future external links if needed
  component?: React.ElementType; // Added for modal components
};

const gamesData: GameInfo[] = [
  {
    title: 'Quiz Geral de Identificação',
    description: 'Teste seus conhecimentos identificando a qual <strong class="font-semibold text-foreground">grupo</strong> pertence cada planta em um <i class="text-foreground/90">desafio completo</i>.',
    icon: Brain,
    component: GeneralQuiz, // Link to the GeneralQuiz component
  },
  {
    title: 'Jogo do Ciclo Evolutivo',
    description: 'Organize os <strong class="font-semibold text-foreground">marcos evolutivos</strong> das plantas na <i class="text-foreground/90">ordem correta</i>.',
    icon: Workflow,
    component: EvolutionCycleGame, // Use the EvolutionCycleGame component
  },
   // Removed 'Desafio da Estrutura'
   // {
   //  title: 'Desafio da Estrutura',
   //  description: 'Associe as <strong class="font-semibold text-foreground">estruturas</strong> (<i class="text-foreground/90">raiz, caule, flor</i>) aos grupos de plantas corretos.',
   //  icon: Gamepad2, // Using Gamepad2 for another game type
   //  // link: '/games/structure-challenge', // Placeholder for future link
   // },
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"> {/* Adjusted grid-cols to 2 */}
          {gamesData.map((game, index) => (
            <Card
              key={index}
              className={cn(
                  "flex flex-col items-center text-center p-6 shadow-md bg-card transition-all duration-300 ease-in-out group", // Added group class for hover effects on children
                  "hover:shadow-xl hover:-translate-y-1.5 hover:scale-[1.03]" // Hover effect
              )}
            >
              <CardHeader className="p-0 mb-4">
                 <div className="p-3 rounded-full bg-accent text-accent-foreground mb-3 inline-block transition-transform duration-300 group-hover:scale-110">
                    <game.icon className="w-8 h-8" />
                 </div>
                <CardTitle className="text-xl font-semibold">{game.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: game.description }}/>
              </CardContent>

               {/* Conditional rendering based on game type */}
               {game.component ? (
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="default" className="mt-4 bg-primary hover:bg-primary/90 transition-transform duration-300 hover:scale-105">
                        Jogar Agora
                     </Button>
                   </DialogTrigger>
                   {/* Adjusted max width for games */}
                   <DialogContent className="sm:max-w-xl md:max-w-2xl lg:max-w-3xl max-h-[90svh] flex flex-col p-0">
                     <DialogHeader className="p-6 pb-4 border-b sticky top-0 bg-background z-10">
                       <DialogTitle className="text-2xl text-primary">{game.title}</DialogTitle>
                       <DialogDescription>Teste seus conhecimentos!</DialogDescription>
                       <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-20">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
                         <span className="sr-only">Fechar</span>
                       </DialogClose>
                     </DialogHeader>
                     <div className="flex-grow overflow-y-auto p-6">
                        <game.component />
                     </div>
                   </DialogContent>
                 </Dialog>
               ) : game.link ? (
                 <Button asChild variant="default" className="mt-4 bg-primary hover:bg-primary/90 transition-transform duration-300 hover:scale-105">
                    <Link href={game.link}>Jogar Agora</Link>
                 </Button>
               ) : (
                 <Button disabled variant="secondary" className="mt-4 cursor-not-allowed">
                    Em Breve
                 </Button>
               )}
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-8">
            Nossos jogos são projetados para serem educativos e divertidos. Fique atento às novidades!
         </p>
      </div>
    </section>
  );
}
