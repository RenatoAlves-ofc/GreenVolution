'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Waves, Scaling, LandPlot, Droplets, GitBranch, Layers, Network, Dna } from 'lucide-react'; // Updated icons
import { cn } from '@/lib/utils';

// Helper function to format text (bold, italic, underline)
function formatText(text: string): string {
  if (!text) return ''; // Added check for empty or null text
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Updated timeline events focusing on early evolution and Briófitas, with refined descriptions
const timelineEvents = [
  {
    id: 1,
    title: 'Vida Aquática Ancestral',
    group: 'Algas Verdes',
    description: `Ancestrais das plantas terrestres, as algas verdes viviam na __água__, com estrutura simples e sem tecidos especializados.`,
    icon: Waves,
    color: 'text-cyan-600',
  },
  {
    id: 2,
    title: 'Pressão Seletiva: Ambiente Terrestre',
    group: 'Transição',
    description: `Mudanças climáticas e competição na água criaram __pressões seletivas__, favorecendo organismos capazes de sobreviver em terra firme.`,
    icon: Scaling, // Icon representing pressure/balance/change
    color: 'text-orange-600',
  },
  {
    id: 3,
    title: 'Aparecimento das Briófitas',
    group: 'Briófitas',
    description: `As primeiras plantas terrestres surgem, ainda **avasculares**, mas com __cutícula__ rudimentar e __embrião protegido__ - adaptações cruciais à vida fora d'água.`,
    icon: LandPlot, // Icon representing land colonization
    color: 'text-green-600',
  },
  {
    id: 4,
    title: 'Alta Dependência da Água (Reprodução)',
    group: 'Briófitas - Limitação',
    description: `Apesar de terrestres, a fecundação ainda exige __água líquida__ para que os gametas masculinos flagelados alcancem o feminino, limitando sua distribuição.`,
    icon: Droplets, // Icon representing water dependence
    color: 'text-blue-500',
  },
  {
    id: 5,
    title: 'Diversificação dos Grupos',
    group: 'Briófitas - Evolução Interna',
    description: `As briófitas diversificam-se nas linhagens de **musgos**, **hepáticas** e **antóceros**, cada uma com adaptações e características próprias.`,
    icon: GitBranch, // Icon representing diversification
    color: 'text-purple-600',
  },
   {
    id: 6,
    title: 'Papel Ecológico e Formação do Solo',
    group: 'Briófitas - Impacto',
    description: `Como pioneiras, ajudam a __degradar rochas__ e acumular matéria orgânica, iniciando a __formação dos primeiros solos__ e retendo umidade.`,
    icon: Layers, // Icon representing soil layers/formation
    color: 'text-yellow-700', // Brown/Yellow for soil
  },
   {
    id: 7,
    title: 'Surgimento das Pteridófitas',
    group: 'Pteridófitas - Inovação',
    description: `Surge o __tecido vascular__ (xilema e floema), permitindo maior **porte**, **eficiência no transporte** de água e superando limitações das briófitas.`,
    icon: Network, // Icon representing vascular network
    color: 'text-emerald-600',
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
            Visualize os marcos cruciais que moldaram o reino vegetal ao longo de milhões de anos, começando com as primeiras adaptações terrestres.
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
                         "flex-col md:flex-row", // Keep flex-row base for structure
                         !isLeft && "md:flex-row-reverse" // Apply reverse only for right-side elements
                      )}
                      style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }} // Stagger delay
                    >
                        {/* Card Container */}
                        <div className={cn(
                            "w-full md:w-1/2",
                             isLeft ? "md:pr-8" : "md:pl-8", // Padding to separate from center line on desktop
                             // Text alignment for the card content on desktop
                             "text-center", // Default center (mobile)
                             isLeft ? "md:text-left" : "md:text-right" // Align left/right on desktop
                         )}>
                            <Card className={cn(
                               "shadow-md hover:shadow-lg border group inline-block w-full", // Ensure card takes width
                               `border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]`, // General hover effect
                            )}>
                                <CardHeader className={cn(
                                    "pb-3 pt-4 flex-col items-center gap-2", // Default column center align
                                     // Desktop alignment: row, potentially reversed
                                    "md:flex-row",
                                     !isLeft && "md:flex-row-reverse" // Reverse icon/title order on the right side on desktop
                                    )}>
                                    <div className={cn("p-2 rounded-full bg-muted inline-block", event.color)}>
                                        <event.icon className="w-6 h-6" />
                                    </div>
                                    {/* Adjust text alignment within the header text div */}
                                    <div className={cn(
                                        "flex-grow text-center", // Default center align text
                                        isLeft ? "md:text-left" : "md:text-right" // Align text left/right on desktop
                                        )}>
                                        <CardTitle as="h4" className="text-lg font-semibold">{event.title}</CardTitle>
                                        <CardDescription className="text-sm italic">{event.group}</CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-0">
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