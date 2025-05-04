
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Waves, LandPlot, Network, Package, Flower, Dna } from 'lucide-react'; // Added Dna, replaced ArrowDown
import { cn } from '@/lib/utils';

// Helper function to format text (bold, italic, underline)
function formatText(text: string): string {
  if (!text) return ''; // Added check for empty or null text
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Define timeline events using the formatText helper and add icons
const timelineEvents = [
  {
    id: 1,
    title: 'Origem Aquática',
    group: 'Algas Verdes',
    description: `Ancestrais aquáticas ${formatText('* (algas verdes)*')} das plantas terrestres, vivendo em ${formatText('**água doce**')}.`,
    icon: Waves,
    color: 'text-cyan-600',
  },
  {
    id: 2,
    title: 'Colonização Terrestre',
    group: 'Briófitas',
    description: `Primeiras plantas a habitar o ambiente terrestre firme (${formatText('**briófitas**')}). Ainda dependentes de ${formatText('__água__')} para reprodução.`,
    icon: LandPlot,
    color: 'text-green-600',
  },
  {
    id: 3,
    title: 'Surgimento Vascular',
    group: 'Pteridófitas',
    description: `Desenvolvimento de ${formatText('**tecidos condutores')} (xilema e floema) nas ${formatText('*pteridófitas*')}, permitindo ${formatText('__maior porte__')}.`,
    icon: Network, // Changed from Trees to Network
    color: 'text-emerald-600',
  },
  {
    id: 4,
    title: 'Evolução da Semente',
    group: 'Gimnospermas',
    description: `Surgimento da ${formatText('**semente "nua"**')} nas ${formatText('*gimnospermas*')}, protegendo o embrião e ${formatText('__independência da água__')} para fecundação.`,
    icon: Package, // Changed from Seedling to Package
    color: 'text-amber-700',
  },
  {
    id: 5,
    title: 'Flores e Frutos',
    group: 'Angiospermas',
    description: `Desenvolvimento de ${formatText('**flores')} (atração de polinizadores) e ${formatText('**frutos')} (proteção/dispersão) nas ${formatText('*angiospermas*')}, levando à ${formatText('__grande diversificação__')}.`,
    icon: Flower,
    color: 'text-pink-600',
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
            Visualize os marcos que moldaram o reino vegetal ao longo de milhões de anos.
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
                         // If isLeft, default flex-row is used. If !isLeft, apply flex-row-reverse.
                         isLeft ? "md:flex-row" : "md:flex-row-reverse", // Apply row-reverse for odd indices (right side)
                         // Mobile: always vertical column
                         "flex-col md:flex-row"
                      )}
                      style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }} // Stagger delay
                    >
                        {/* Card Container */}
                        <div className={cn(
                            "w-full md:w-1/2",
                             isLeft ? "md:pr-8" : "md:pl-8", // Padding to separate from center line
                             !isLeft && "md:text-right" // Align text to right for right-side cards
                         )}>
                            <Card className={cn(
                               "shadow-md hover:shadow-lg border group", // Removed specific color border here
                               `border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]`, // General hover effect
                            )}>
                                <CardHeader className={cn(
                                    "pb-3 pt-4 flex-row items-center gap-3",
                                     !isLeft && "md:flex-row-reverse" // Reverse icon/title order on the right side
                                    )}>
                                    <div className={cn("p-2 rounded-full bg-muted inline-block", event.color)}>
                                        <event.icon className="w-6 h-6" />
                                    </div>
                                    {/* Adjust text alignment within the header text div */}
                                    <div className={cn(
                                        "flex-grow",
                                         // Text alignment is handled by the parent container's md:text-right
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
                        {/* Vertical line for mobile */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border/30 md:hidden" aria-hidden="true"></div>
                         {/* Connector point for mobile */}
                         <div className="absolute left-1/2 top-0 -translate-x-1/2 w-3 h-3 bg-primary rounded-full border-2 border-background md:hidden" aria-hidden="true"></div>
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
