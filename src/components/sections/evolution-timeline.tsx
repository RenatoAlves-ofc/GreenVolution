
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Milestone, Waves, LandPlot, Trees, Sprout, Flower } from 'lucide-react'; // Replaced Seedling with Sprout
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const timelineEvents = [
  {
    title: 'Origem Aquática',
    group: 'Algas Verdes',
    description: 'Ancestrais das plantas terrestres, vivendo em ambientes aquáticos. Desenvolveram <strong class="font-semibold">clorofila a e b</strong>.',
    era: '~1 bilhão de anos atrás',
    icon: Waves,
    color: 'text-blue-500 dark:text-blue-400', // Azul Natural reference
  },
  {
    title: 'Colonização Terrestre',
    group: 'Briófitas',
    description: 'Primeiras plantas a habitar o ambiente <strong class="font-semibold">terrestre firme</strong>. Pequenas, <i class="text-foreground/90">avasculares</i> e dependentes de água para reprodução.',
    era: '~470 milhões de anos atrás (<i class="text-muted-foreground">Ordoviciano</i>)',
    icon: LandPlot,
    color: 'text-green-600 dark:text-green-500', // Verde Folha reference
  },
  {
    title: 'Surgimento Vascular',
    group: 'Pteridófitas',
    description: 'Desenvolvimento de <strong class="font-semibold">tecidos condutores</strong> (xilema e floema), permitindo maior porte e eficiência no transporte de água.',
    era: '~425 milhões de anos atrás (<i class="text-muted-foreground">Siluriano</i>)',
    icon: Trees, // Using Trees, can be adjusted
    color: 'text-emerald-600 dark:text-emerald-500', // Verde Claro reference
  },
  {
    title: 'Evolução da Semente',
    group: 'Gimnospermas',
    description: 'Surgimento da <strong class="font-semibold">semente</strong> (<i class="text-foreground/90">"nua"</i>), uma estrutura protetora e nutritiva para o embrião, liberando a dependência da água para fecundação.',
    era: '~360 milhões de anos atrás (<i class="text-muted-foreground">Devoniano</i>)',
    icon: Sprout, // Replaced Seedling with Sprout
    color: 'text-amber-700 dark:text-amber-600', // Marrom Tronco reference
  },
  {
    title: 'Flores e Frutos',
    group: 'Angiospermas',
    description: 'Desenvolvimento de <strong class="font-semibold">flores</strong> (atração de polinizadores) e <strong class="font-semibold">frutos</strong> (proteção e dispersão da semente), levando a uma <i class="text-foreground/90">enorme diversificação</i>.',
    era: '~140 milhões de anos atrás (<i class="text-muted-foreground">Cretáceo</i>)',
    icon: Flower,
    color: 'text-pink-500 dark:text-pink-400', // Accent (Terracotta) or other suitable color
  },
];

export function EvolutionTimeline() {
    const [visibleItems, setVisibleItems] = React.useState<number[]>([]);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.getAttribute('data-index') || '0', 10);
                        setVisibleItems((prev) => [...new Set([...prev, index])]); // Add index if intersecting
                    }
                     // Optional: remove index when not intersecting for exit animations
                     // else {
                     //    const index = parseInt(entry.target.getAttribute('data-index') || '0', 10);
                     //    setVisibleItems((prev) => prev.filter(i => i !== index));
                     // }
                });
            },
            { threshold: 0.2 } // Trigger when 20% of the item is visible
        );

        const items = document.querySelectorAll('.timeline-item');
        items.forEach((item) => observer.observe(item));

        return () => items.forEach((item) => observer.unobserve(item));
    }, []);

  return (
    <section id="evolution" className="py-16 md:py-24 bg-gradient-to-b from-background via-secondary/10 to-background overflow-hidden"> {/* Prevent horizontal overflow */}
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            A <span className="underline decoration-accent decoration-2 underline-offset-4">Jornada Evolutiva</span> das Plantas
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Uma linha do tempo visual mostrando os <strong className="font-semibold text-foreground">marcos cruciais</strong> na história das plantas.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
           {/* Central Timeline Line */}
           <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 hidden md:block rounded-full"></div>

          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className={cn(
                `timeline-item mb-8 md:mb-12 flex md:items-center w-full transition-all duration-700 ease-out`,
                index % 2 === 0 ? 'md:flex-row-reverse' : '',
                visibleItems.includes(index) ? 'opacity-100 translate-x-0' : 'opacity-0 ' + (index % 2 === 0 ? 'translate-x-10' : '-translate-x-10') // Slide in from sides
              )}
              data-index={index}
              style={{ transitionDelay: `${index * 100}ms` }} // Stagger animation
            >
              {/* Connector Dot */}
               <div className="hidden md:block absolute left-1/2 -translate-x-1/2 -translate-y-0 z-10">
                 <div className="w-5 h-5 rounded-full bg-primary border-4 border-background flex items-center justify-center shadow-md">
                    <Milestone className="w-3 h-3 text-primary-foreground"/>
                 </div>
              </div>


              {/* Content Card */}
              <Card className={cn(
                    `w-full md:w-[calc(50%-2rem)] shadow-md border border-border/50 transition-all duration-300 ease-in-out`,
                    `hover:shadow-lg hover:border-accent/70 hover:-translate-y-1`, // Hover effect
                    index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                 )}
              >
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                   <div className={`p-2 rounded-full bg-muted ${event.color}`}>
                      <event.icon className="w-6 h-6 text-primary-foreground dark:text-primary" />
                   </div>
                  <div className="flex-1">
                    <CardTitle className={`text-xl font-semibold ${event.color}`}>{event.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: event.era }}/>
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                  <p className="font-medium mb-1 text-primary">{event.group}</p>
                  <p className="text-sm text-foreground/90" dangerouslySetInnerHTML={{ __html: event.description }}/>
                </CardContent>
              </Card>

               {/* Spacer for mobile */}
               <div className="md:hidden w-full my-4">
                  <Separator />
               </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

