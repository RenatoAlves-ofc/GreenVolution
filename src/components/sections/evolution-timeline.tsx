
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Waves, Scaling, LandPlot, Network, Dna, Package, Wind, Flower, Apple, Bug, Milestone, Sparkles, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

// Helper function to format text (bold, italic, underline) - Moved outside component
function formatText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Updated timeline events with refined descriptions and icons
const timelineEvents = [
  {
    id: 1,
    title: 'Vida Aquática Ancestral',
    group: 'Algas Verdes',
    description: `*Algas verdes* ancestrais viviam na __água__, com estrutura simples e sem tecidos especializados para a vida terrestre.`,
    icon: Waves,
    color: 'text-cyan-600 dark:text-cyan-400',
  },
  {
    id: 2,
    title: 'Pressão Seletiva: Ambiente Terrestre',
    group: 'Transição',
    description: `Mudanças ambientais e competição criaram __pressões seletivas__, favorecendo organismos capazes de sobreviver fora d'água.`,
    icon: Scaling,
    color: 'text-orange-600 dark:text-orange-400',
  },
  {
    id: 3,
    title: 'Aparecimento das Briófitas',
    group: 'Briófitas',
    description: `Primeiras plantas **avasculares** a colonizar a terra, com __cutícula__ e __embrião protegido__, mas ainda dependentes de água.`,
    icon: LandPlot,
    color: 'text-green-600 dark:text-green-400',
  },
  {
    id: 4,
    title: 'Surgimento das Pteridófitas',
    group: 'Pteridófitas - Inovação',
    description: `Desenvolvimento do __tecido vascular__ (*xilema* e *floema*), permitindo maior **porte** e eficiência no transporte de água.`,
    icon: Network, // Represents vascular network
    color: 'text-emerald-600 dark:text-emerald-400',
  },
   {
    id: 5,
    title: 'Evolução da Semente: Gimnospermas',
    group: 'Gimnospermas - Inovação',
    description: `Surge a **semente "nua"** (protegendo o embrião) e o **grão de pólen**, eliminando a __dependência da água__ para a fecundação.`,
    icon: Package, // Represents seed
    color: 'text-yellow-700 dark:text-yellow-500',
  },
  {
    id: 6,
    title: 'Conquista de Novos Ambientes',
    group: 'Gimnospermas - Expansão',
    description: `A semente e o pólen (disperso pelo *vento*) permitem colonizar ambientes __mais secos e frios__, como as *coníferas*.`,
    icon: Wind, // Represents wind dispersal/adaptation
    color: 'text-sky-600 dark:text-sky-400',
  },
   {
    id: 7,
    title: 'Aparecimento das Flores: Angiospermas',
    group: 'Angiospermas - Inovação',
    description: `Desenvolvimento da **flor**, estrutura que atrai **polinizadores** (insetos, aves), e ocorrência da __fecundação dupla__.`,
    icon: Flower,
    color: 'text-pink-500 dark:text-pink-400',
  },
   {
    id: 8,
    title: 'Evolução do Fruto',
    group: 'Angiospermas - Inovação',
    description: `O ovário da flor se desenvolve no **fruto**, que __protege a semente__ e auxilia na sua **dispersão** por animais e outros meios.`,
    icon: Apple,
    color: 'text-red-600 dark:text-red-500',
  },
  {
    id: 9,
    title: 'Coevolução e Domínio Atual',
    group: 'Angiospermas - Diversificação',
    description: `Intensa **coevolução** com animais leva a uma __explosão de diversidade__. Angiospermas tornam-se o grupo **dominante** globalmente.`,
    icon: Bug, // Represents coevolution with insects/animals
    color: 'text-purple-600 dark:text-purple-400',
  },
    {
    id: 10,
    title: 'Presente e Futuro',
    group: 'Biodiversidade Atual',
    description: `A contínua interação entre plantas e ambiente molda a __biodiversidade__ que vemos hoje, enfrentando novos desafios climáticos e ecológicos.`,
    icon: Milestone, // Represents current state/future
    color: 'text-indigo-500 dark:text-indigo-400',
  },
];

export function EvolutionTimeline() {
    const [isVisible, setIsVisible] = React.useState(false);
    const sectionRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 } // Trigger when 15% is visible
        );

        const currentRef = sectionRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

  return (
    <section id="evolution" className="py-12 md:py-20 lg:py-24 bg-muted/40" ref={sectionRef}> {/* Adjusted padding */}
      <div className="container px-4 md:px-6">
        <div className={cn(
                "max-w-3xl mx-auto text-center mb-12 md:mb-16 transition-opacity duration-700 ease-out", // Adjusted margin
                 isVisible ? "opacity-100" : "opacity-0"
             )}
             style={{ transitionDelay: isVisible ? '50ms' : '0ms' }}
        >
           <Dna className="w-10 h-10 md:w-12 md:h-12 mx-auto text-primary mb-3 md:mb-4"/> {/* Responsive size */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-foreground"> {/* Responsive heading */}
            A Jornada <span className="heading-accent underline decoration-accent decoration-2 underline-offset-4">Evolutiva</span> das Plantas
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/80"> {/* Responsive text */}
            Visualize os marcos cruciais que moldaram o reino vegetal, desde as algas ancestrais até a diversidade atual.
          </p>
        </div>

        {/* Timeline visualization - Alternating Left/Right */}
        <div className="relative w-full max-w-3xl lg:max-w-4xl mx-auto py-6 md:py-8"> {/* Adjusted max-width and padding */}
           {/* Central Vertical Line */}
           <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-border/60 rounded-full -translate-x-1/2 hidden md:block" aria-hidden="true"></div>

           <div className="space-y-12 md:space-y-0"> {/* Adjusted spacing */}
            {timelineEvents.map((event, index) => {
                const isLeft = index % 2 === 0;
                return (
                    <div
                      key={event.id}
                      className={cn(
                        "relative flex items-center w-full transition-all duration-700 ease-out transform", // Base transition classes
                        // Apply animation based on visibility
                        isVisible ? `opacity-100 translate-y-0 translate-x-0` : 'opacity-0',
                         // Initial position for animation based on side
                         isLeft ? 'md:-translate-x-8' : 'md:translate-x-8', // Horizontal offset for desktop entry
                         'translate-y-8', // Vertical offset for entry on all screens
                         // Alternating alignment for md+ screens
                         "flex-col md:flex-row",
                         isLeft ? "md:justify-start" : "md:justify-end" // Use justify for positioning card container
                      )}
                      style={{ transitionDelay: isVisible ? `${250 + index * 200}ms` : '0ms' }} // Adjusted stagger delay
                    >
                        {/* Card Container Wrapper - Needed for correct alternating layout */}
                        <div className={cn(
                            "w-full md:w-1/2",
                            isLeft ? "md:pr-8 lg:pr-10" : "md:pl-8 lg:pl-10", // Responsive padding from center line
                             // Text alignment inside the card should match its side
                            isLeft ? "md:text-right" : "md:text-left",
                            "text-center mb-8 md:mb-0" // Default center for mobile, add bottom margin for mobile only
                         )}>
                            <Card className={cn(
                               "shadow-lg hover:shadow-xl border-2 group w-full h-full",
                               `border-transparent hover:border-primary/30 transition-all duration-300 hover:scale-[1.03] bg-card`, // Use bg-card
                               "flex flex-col"
                            )}>
                                <CardHeader className={cn(
                                    "pb-2 sm:pb-3 pt-4 sm:pt-5 flex-col items-center gap-2", // Responsive padding, default column center align
                                    // Desktop alignment: row, potentially reversed
                                    "md:flex-row md:items-start", // Align items start on desktop row
                                    isLeft && "md:flex-row-reverse" // Reverse icon/title on LEFT side on desktop
                                    )}>
                                    <div className={cn("p-2 sm:p-2.5 rounded-full bg-muted inline-block border border-border/50", event.color)}>
                                        <event.icon className="w-5 h-5 sm:w-6 sm:h-6" /> {/* Responsive icon size */}
                                    </div>
                                    <div className={cn(
                                        "flex-grow text-center", // Default center align text
                                        isLeft ? "md:text-right" : "md:text-left" // Align text left/right on desktop
                                        )}>
                                        {/* Ensure title has good contrast in dark mode */}
                                        <CardTitle as="h4" className="text-base sm:text-lg font-semibold text-primary dark:text-foreground">{event.title}</CardTitle> {/* Responsive text size */}
                                        <CardDescription className="text-xs sm:text-sm italic text-muted-foreground">{event.group}</CardDescription> {/* Responsive text size */}
                                    </div>
                                </CardHeader>
                                <CardContent className={cn(
                                     "pt-0 pb-4 sm:pb-5 flex-grow", // Responsive padding
                                      isLeft ? "md:text-right" : "md:text-left", // Align content text
                                      "text-center" // Default center for mobile
                                )}>
                                    {/* Adjust prose size for responsiveness */}
                                    <div className="text-xs sm:text-sm text-foreground/90 dark:text-foreground/85 leading-relaxed prose prose-xs sm:prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: formatText(event.description) }}/>
                                </CardContent>
                            </Card>
                        </div>

                         {/* Central Icon/Dot on the line (visible on md+) */}
                         <div className={cn(
                             "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 bg-primary rounded-full border-3 md:border-4 border-background hidden md:block z-10 shadow", // Responsive size
                             // Animate the dot appearance
                             isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                             'transition-all duration-500 ease-out'
                            )}
                            style={{ transitionDelay: isVisible ? `${250 + index * 200 + 100}ms` : '0ms' }} // Delay slightly after card
                            aria-hidden="true">
                        </div>

                        {/* Vertical line connectors for mobile (Simplified) */}
                        {/* Top connector (for all but first) */}
                         {index > 0 && <div className="absolute left-1/2 -translate-x-1/2 h-8 w-0.5 bg-border/50 top-[-2rem] md:hidden" aria-hidden="true"></div>}
                         {/* Mobile Dot */}
                         <div className="absolute left-1/2 top-0 -translate-x-1/2 w-3 h-3 bg-primary rounded-full border-2 border-background md:hidden shadow" aria-hidden="true"></div>
                         {/* Bottom connector (for all but last) */}
                         {index < timelineEvents.length - 1 && <div className="absolute left-1/2 -translate-x-1/2 h-8 w-0.5 bg-border/50 bottom-[-2rem] md:hidden" aria-hidden="true"></div>} {/* Adjusted position */}

                    </div>
                );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
