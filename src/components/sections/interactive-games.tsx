
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gamepad2, Brain, Workflow } from 'lucide-react'; // Icons for games
import { cn } from '@/lib/utils';

type GameInfo = {
  title: string;
  description: string;
  icon: React.ElementType;
  link?: string; // Optional link to game page/modal trigger
};

const gamesData: GameInfo[] = [
  {
    title: 'Quiz Geral de Identificação',
    description: 'Teste seus conhecimentos identificando a qual <strong class="font-semibold text-foreground">grupo</strong> pertence cada planta.',
    icon: Brain,
  },
  {
    title: 'Jogo do Ciclo Evolutivo',
    description: 'Organize os <strong class="font-semibold text-foreground">marcos evolutivos</strong> das plantas na <i class="text-foreground/90">ordem correta</i>.',
    icon: Workflow,
  },
   {
    title: 'Desafio da Estrutura',
    description: 'Associe as <strong class="font-semibold text-foreground">estruturas</strong> (<i class="text-foreground/90">raiz, caule, flor</i>) aos grupos de plantas corretos.',
    icon: Gamepad2, // Using Gamepad2 for another game type
  },
];

export function InteractiveGames() {
  return (
    <section id="games" className="py-16 md:py-24 bg-gradient-to-b from-background via-secondary/10 to-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
           <Gamepad2 className="w-12 h-12 mx-auto text-accent mb-4" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            Jogos <span className="underline decoration-accent decoration-2 underline-offset-4">Interativos Educativos</span>
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Aprenda sobre plantas de forma <strong className="font-semibold text-foreground">divertida</strong> e <i className="text-foreground/90">desafiadora</i>! (Jogos em desenvolvimento)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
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
               <Button disabled variant="secondary" className="mt-4 cursor-not-allowed">
                  Em Breve
               </Button>
               {/* Replace Button with actual link or trigger when games are ready
               <Button asChild variant="default" className="mt-4 bg-primary hover:bg-primary/90 transition-transform duration-300 hover:scale-105">
                  <Link href={game.link || '#'}>Jogar Agora</Link>
               </Button>
               */}
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-8">
            Nossos jogos são baseados em <i className="text-foreground/90">HTML5</i> e não requerem login. Fique atento às novidades!
         </p>
      </div>
    </section>
  );
}

