
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Milestone, Waves, LandPlot, Trees, Sprout, Flower, ArrowRight, ArrowDown } from 'lucide-react'; // Removed Recycle, not used directly here
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

// Helper function for formatting text - Defined *before* use
const format = {
  bold: (text: string) => `**${text}**`,
  italic: (text: string) => `*${text}*`,
  underline: (text: string) => `__${text}__`,
};

const cycleSteps = [
  {
    group: 'Ancestral (Algas Verdes)',
    step: 1,
    title: 'Origem Aquática',
    icon: Waves,
    color: 'text-blue-500 dark:text-blue-400',
    description: `Ciclo de vida predominantemente ${format.bold('haplonte')} ou ${format.bold('haplodiplonte')} isomórfico. Reprodução sexuada dependente da água.`,
  },
  {
    group: 'Briófitas',
    step: 2,
    title: 'Conquista Terrestre Inicial',
    icon: LandPlot,
    color: 'text-green-600 dark:text-green-500',
    description: `Ciclo ${format.bold('diplobionte heteromórfico')} com ${format.underline('gametófito (n) dominante')}. Esporófito (2n) dependente. Fecundação ainda ${format.underline('dependente de água')} (anterozoides flagelados). Reprodução por ${format.bold('esporos')}.`,
  },
  {
    group: 'Pteridófitas',
    step: 3,
    title: 'Domínio do Esporófito',
    icon: Trees,
    color: 'text-emerald-600 dark:text-emerald-500',
    description: `Ciclo ${format.bold('diplobionte heteromórfico')} com ${format.underline('esporófito (2n) dominante')} e vascularizado. Gametófito (${format.italic('protalo')}) reduzido, mas geralmente de vida livre. Fecundação ainda ${format.underline('dependente de água')}. Reprodução por ${format.bold('esporos')}. Surge a ${format.bold('heterosporia')} em alguns grupos.`,
  },
  {
    group: 'Gimnospermas',
    step: 4,
    title: 'Invenção da Semente',
    icon: Sprout,
    color: 'text-amber-700 dark:text-amber-600',
    description: `Esporófito (2n) dominante. Gametófitos ${format.underline('extremamente reduzidos')} e dependentes, protegidos no esporófito (grão de pólen e óvulo). ${format.bold('Independência da água')} para fecundação (tubo polínico). Reprodução por ${format.bold('sementes nuas')}.`,
  },
  {
    group: 'Angiospermas',
    step: 5,
    title: 'Flores, Frutos e Dupla Fecundação',
    icon: Flower,
    color: 'text-pink-500 dark:text-pink-400',
    description: `Esporófito (2n) dominante. Gametófitos muito reduzidos. ${format.bold('Flores')} para polinização eficiente. ${format.bold('Dupla fecundação')} leva à formação do embrião (2n) e ${format.underline('endosperma (3n)')}. Reprodução por ${format.bold('sementes protegidas em frutos')}.`,
  },
];


export function EvolutionTimeline() {
    const [visibleItems, setVisibleItems] = React.useState<number[]>([]);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const step = parseInt(entry.target.getAttribute('data-step') || '0', 10);
                        setVisibleItems((prev) => [...new Set([...prev, step])]);
                    }
                });
            },
            { threshold: 0.3 } // Trigger when 30% of the item is visible
        );

        const items = document.querySelectorAll('.cycle-step-item');
        items.forEach((item) => observer.observe(item));

        return () => items.forEach((item) => observer.unobserve(item));
    }, []);

  return (
    <section id="evolution" className="py-16 md:py-24 bg-gradient-to-b from-background via-secondary/10 to-background overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            Reprodução e <span className="underline decoration-accent decoration-2 underline-offset-4">Ciclo Evolutivo</span> das Plantas
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Acompanhe as <strong className="font-semibold text-foreground">transformações chave</strong> nos ciclos de vida e estratégias reprodutivas ao longo da evolução vegetal.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
           {/* Central Timeline Line - Vertical on mobile, horizontal aspect on larger screens implied by layout */}
           <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 rounded-full"></div>

          {cycleSteps.map((step, index) => (
            <div
              key={step.step}
              className={cn(
                `cycle-step-item mb-8 md:mb-0 flex items-start w-full transition-all duration-700 ease-out relative group`, // Added relative and group
                // Simple fade-in for now, can add slide later
                visibleItems.includes(step.step) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
                // Alternating sides on desktop
                'md:w-1/2',
                 index % 2 === 0 ? 'md:ml-auto md:pl-10' : 'md:mr-auto md:pr-10 md:text-right',
                 // Mobile layout: Full width, padding left
                 'pl-10 md:pl-0',
                 // Last item no margin bottom
                 index === cycleSteps.length - 1 ? 'mb-0' : 'md:mb-12'
              )}
              data-step={step.step}
              style={{ transitionDelay: `${index * 150}ms` }} // Stagger animation
            >
              {/* Connector Dot - Adjusted positioning for mobile and desktop */}
              <div className="absolute left-4 md:left-1/2 top-5 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                 <div className={cn(
                     "w-5 h-5 rounded-full bg-primary border-4 border-background flex items-center justify-center shadow-md transition-transform duration-300",
                     visibleItems.includes(step.step) ? "scale-100" : "scale-0" // Scale in dot
                    )}>
                    <Milestone className="w-3 h-3 text-primary-foreground"/>
                 </div>
              </div>

              {/* Animated Arrow (Only between steps) */}
              {index < cycleSteps.length - 1 && (
                  <div className={cn(
                      "absolute left-4 md:left-1/2 top-full md:top-1/2 z-0 -translate-x-1/2",
                      "transition-opacity duration-500 ease-in-out",
                      visibleItems.includes(step.step + 1) ? "opacity-100" : "opacity-0", // Fade in when next item is visible
                      index % 2 === 0 ? 'md:-translate-y-[calc(50%_+_1.5rem)] md:translate-x-[calc(100%_+_1rem)]' : 'md:-translate-y-[calc(50%_+_1.5rem)] md:-translate-x-[calc(100%_+_1rem)] md:scale-x-[-1]', // Position between cards on desktop
                      'md:rotate-0' // Horizontal arrow on desktop
                  )}>
                      {/* Arrow pointing down on mobile */}
                      <ArrowDown className="w-6 h-10 text-accent/70 animate-pulse md:hidden" />
                      {/* Arrow pointing right/left on desktop */}
                      <ArrowRight className="w-10 h-6 text-accent/70 animate-pulse hidden md:block" />
                  </div>
              )}


              {/* Content Card */}
              <Card className={cn(
                    `w-full shadow-md border border-border/50 transition-all duration-300 ease-in-out`,
                    `hover:shadow-lg hover:border-accent/70 hover:-translate-y-1`, // Hover effect
                    // Align card text based on side
                    index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                 )}
              >
                <CardHeader className={cn(
                    "flex flex-row items-center gap-4 space-y-0 pb-2",
                    index % 2 !== 0 && 'md:flex-row-reverse' // Reverse icon/text order for right side
                    )}
                 >
                   <div className={`p-2 rounded-full bg-muted ${step.color}`}>
                      <step.icon className="w-6 h-6 text-primary-foreground dark:text-primary" />
                   </div>
                  <div className="flex-1">
                    <CardTitle className={`text-xl font-semibold ${step.color}`}>{step.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{step.group}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                   {/* Use dangerouslySetInnerHTML to render formatted text */}
                  <p className="text-sm text-foreground/90" dangerouslySetInnerHTML={{ __html: step.description.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>').replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>').replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>') }}/>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
