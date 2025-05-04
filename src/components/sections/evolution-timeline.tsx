
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Waves, Scaling, LandPlot, Droplets, GitBranch, Layers, Network, Dna, Package, Wind, Flower, Apple, Sparkles, Bug } from 'lucide-react'; // Added new icons: Package, Wind, Flower, Apple, Sparkles, Bug
import { cn } from '@/lib/utils';

// Helper function to format text (bold, italic, underline)
function formatText(text: string): string {
  if (!text) return ''; // Added check for empty or null text
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Updated timeline events including Gymnosperms and Angiosperms
const timelineEvents = [
  {
    id: 1,
    title: 'Vida Aquática Ancestral',
    group: 'Algas Verdes',
    description: `Ancestrais das plantas terrestres, as *algas verdes* viviam na __água__, com estrutura simples e sem tecidos especializados.`,
    icon: Waves,
    color: 'text-cyan-600',
  },
  {
    id: 2,
    title: 'Pressão Seletiva: Ambiente Terrestre',
    group: 'Transição',
    description: `Mudanças climáticas e competição na água criaram __pressões seletivas__, favorecendo organismos capazes de sobreviver em terra firme.`,
    icon: Scaling,
    color: 'text-orange-600',
  },
  {
    id: 3,
    title: 'Aparecimento das Briófitas',
    group: 'Briófitas',
    description: `As primeiras plantas terrestres surgem, ainda **avasculares**, mas com __cutícula__ rudimentar e __embrião protegido__ - adaptações cruciais à vida fora d'água.`,
    icon: LandPlot,
    color: 'text-green-600',
  },
  {
    id: 4,
    title: 'Alta Dependência da Água (Reprodução)',
    group: 'Briófitas - Limitação',
    description: `Apesar de terrestres, a fecundação ainda exige __água líquida__ para que os gametas masculinos flagelados alcancem o feminino, limitando sua distribuição.`,
    icon: Droplets,
    color: 'text-blue-500',
  },
   {
    id: 5,
    title: 'Surgimento das Pteridófitas',
    group: 'Pteridófitas - Inovação',
    description: `Surge o __tecido vascular__ (*xilema* e *floema*), permitindo maior **porte**, **eficiência no transporte** de água e superando limitações das briófitas.`,
    icon: Network,
    color: 'text-emerald-600',
  },
   {
    id: 6,
    title: 'Evolução da Semente: Gimnospermas',
    group: 'Gimnospermas - Inovação',
    description: `Desenvolvimento da **semente "nua"**, uma estrutura protetora para o embrião, e do **grão de pólen**, eliminando a __dependência da água__ para a fecundação. Polinização principalmente pelo *vento*.`,
    icon: Package, // Icon for seed/package
    color: 'text-yellow-700', // Brown/Yellow for seed/cone
  },
  {
    id: 7,
    title: 'Conquista de Ambientes Mais Secos',
    group: 'Gimnospermas - Expansão',
    description: `A semente e o pólen permitem a colonização de ambientes __mais frios e secos__, onde as gimnospermas (como *coníferas*) se tornam dominantes.`,
    icon: Wind, // Icon representing wind/dry environments
    color: 'text-sky-600',
  },
   {
    id: 8,
    title: 'Aparecimento das Flores: Angiospermas',
    group: 'Angiospermas - Inovação',
    description: `Surge a **flor**, estrutura reprodutiva complexa que atrai **polinizadores** (insetos, aves), aumentando a eficiência da reprodução. Ocorre a __fecundação dupla__.`,
    icon: Flower, // Icon for flower
    color: 'text-pink-500',
  },
   {
    id: 9,
    title: 'Evolução do Fruto',
    group: 'Angiospermas - Inovação',
    description: `Desenvolvimento do **fruto** a partir do ovário da flor, que __protege a semente__ e, crucialmente, auxilia na sua **dispersão** por animais e outros agentes.`,
    icon: Apple, // Icon for fruit
    color: 'text-red-600',
  },
  {
    id: 10,
    title: 'Coevolução e Domínio Atual',
    group: 'Angiospermas - Diversificação',
    description: `Intensa **coevolução** com animais (polinizadores, dispersores) leva a uma __explosão de diversidade__. As angiospermas se tornam o grupo **dominante** na maioria dos ecossistemas terrestres atuais.`,
    icon: Bug, // Icon representing insects/coevolution
    color: 'text-purple-600',
  },
];

export function EvolutionTimeline() {
    // State to manage visibility for animations
    const [isVisible, setIsVisible] = React.useState(false);
    const sectionRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target); // Optional: stop observing once visible
                    }
                });
            },
            { threshold: 0.1 } // Trigger when 10% of the section is visible
        );

        const currentRef = sectionRef.current; // Capture ref value
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef); // Use captured value in cleanup
            }
        };
    }, []);

  return (
    <section id="evolution" className="py-16 md:py-24 bg-muted/30" ref={sectionRef}>
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16"> {/* Increased bottom margin */}
           <Dna className="w-12 h-12 mx-auto text-primary mb-4" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            A Jornada <span className="underline decoration-accent decoration-2 underline-offset-4">Evolutiva</span> das Plantas
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Visualize os marcos cruciais que moldaram o reino vegetal ao longo de milhões de anos, desde as algas ancestrais até a diversidade atual.
          </p>
        </div>

        {/* Timeline visualization - Alternating Left/Right */}
        <div className="relative w-full max-w-4xl mx-auto py-8"> {/* Added padding */}
           {/* Central Vertical Line */}
           <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-border/50 rounded-full -translate-x-1/2 hidden md:block" aria-hidden="true"></div>

           <div className="space-y-12 md:space-y-0"> {/* Increased spacing for vertical mobile */}
            {timelineEvents.map((event, index) => {
                const isLeft = index % 2 === 0; // Index 0 is left, 1 is right, 2 is left...
                return (
                    <div
                      key={event.id}
                      className={cn(
                        "relative flex items-center w-full transition-all duration-700 ease-out",
                        // Staggered animation based on visibility
                        isVisible ? `opacity-100 translate-y-0` : 'opacity-0 translate-y-5',
                         // Alternating alignment for md+ screens
                         // Default is flex-col, md+: becomes flex-row or flex-row-reverse
                         "flex-col md:items-stretch", // Use items-stretch for consistent height on desktop
                          isLeft ? "md:flex-row" : "md:flex-row-reverse" // Correctly apply row/row-reverse
                      )}
                      style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }} // Stagger delay
                    >
                        {/* Card Container */}
                        <div className={cn(
                            "w-full md:w-1/2",
                             isLeft ? "md:pr-8" : "md:pl-8", // Padding to separate from center line on desktop
                             // Text alignment for the card content on desktop
                             "text-center", // Default center (mobile)
                             isLeft ? "md:text-right" : "md:text-left" // Align card container side text (opposite of content)
                         )}>
                            <Card className={cn(
                               "shadow-md hover:shadow-lg border group inline-block w-full h-full", // Ensure card takes width and full height
                               `border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]`, // General hover effect
                               "flex flex-col" // Ensure card content can fill height
                            )}>
                                <CardHeader className={cn(
                                    "pb-3 pt-4 flex-col items-center gap-2", // Default column center align
                                     // Desktop alignment: row, potentially reversed
                                    "md:flex-row",
                                     isLeft && "md:flex-row-reverse" // Reverse icon/title order on the LEFT side on desktop
                                    )}>
                                    <div className={cn("p-2 rounded-full bg-muted inline-block", event.color)}>
                                        <event.icon className="w-6 h-6" />
                                    </div>
                                    {/* Adjust text alignment within the header text div */}
                                    <div className={cn(
                                        "flex-grow text-center", // Default center align text
                                        isLeft ? "md:text-right" : "md:text-left" // Align text left/right on desktop
                                        )}>
                                        <CardTitle as="h4" className="text-lg font-semibold">{event.title}</CardTitle>
                                        <CardDescription className="text-sm italic">{event.group}</CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className={cn(
                                     "pt-0 flex-grow", // Allow content to grow
                                      isLeft ? "md:text-right" : "md:text-left" // Align content text
                                )}>
                                    {/* Use dangerouslySetInnerHTML to render formatted text */}
                                    <p className="text-sm text-foreground/80" dangerouslySetInnerHTML={{ __html: formatText(event.description) }}/>
                                </CardContent>
                            </Card>
                        </div>

                         {/* Central Icon/Dot on the line (visible on md+) */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block z-10" aria-hidden="true"></div>

                         {/* Vertical line elements for mobile */}
                         {/* Connector line segment above the dot (for all but the first item) */}
                         {index > 0 && <div className="absolute left-1/2 -translate-x-1/2 h-6 w-0.5 bg-border/30 top-[-1.5rem] md:hidden" aria-hidden="true"></div>}
                         {/* Dot on the line for mobile */}
                         <div className="absolute left-1/2 top-0 -translate-x-1/2 w-3 h-3 bg-primary rounded-full border-2 border-background md:hidden" aria-hidden="true"></div>
                         {/* Connector line segment below the dot (for all but the last item) */}
                          {index < timelineEvents.length - 1 && <div className="absolute left-1/2 -translate-x-1/2 h-6 w-0.5 bg-border/30 top-[0.75rem] md:hidden" aria-hidden="true"></div>}

                          {/* Space element for mobile layout */}
                          <div className="h-8 md:hidden"></div>

                    </div>
                );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
