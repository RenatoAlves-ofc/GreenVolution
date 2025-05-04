
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Waves, LandPlot, Network, Trees, Package, Flower, ArrowRight, Dna } from 'lucide-react'; // Added Network and Dna, replaced Seedling with Package
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

// Helper function to format text (moved outside the component)
function formatText(text: string): string {
  if (!text) return ''; // Added check for empty or null text
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<i class="text-foreground/90">$1</i>')
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}

// Define timeline events using the formatText helper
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
            { threshold: 0.2 } // Trigger when 20% of the section is visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

  return (
    <section id="evolution" className="py-16 md:py-24 bg-muted/30" ref={sectionRef}>
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
           <Dna className="w-12 h-12 mx-auto text-primary mb-4" /> {/* Changed icon */}
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            A Jornada <span className="underline decoration-accent decoration-2 underline-offset-4">Evolutiva</span> das Plantas
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Visualize os marcos que moldaram o reino vegetal ao longo de milhões de anos.
          </p>
        </div>

        {/* Timeline visualization */}
        <div className="relative w-full max-w-5xl mx-auto overflow-hidden">
           {/* Central Line (optional visual guide) */}
           {/* <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div> */}

           <div className="flex flex-col md:flex-row items-stretch justify-between space-y-8 md:space-y-0 md:space-x-4">
            {timelineEvents.map((event, index) => (
                <React.Fragment key={event.id}>
                <div
                  className={cn(
                    "flex-1 flex flex-col items-center transition-all duration-700 ease-out",
                     // Staggered animation based on visibility
                    isVisible ? `opacity-100 translate-y-0` : 'opacity-0 translate-y-5'
                  )}
                  style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }} // Stagger delay
                >
                    <Card className={cn(
                       "w-full h-full flex flex-col text-center shadow-md hover:shadow-lg border",
                        `border-${event.color.replace('text-','').split('-')[0]}-200 dark:border-${event.color.replace('text-','').split('-')[0]}-800/50`,
                        'hover:border-primary/50 transition-colors duration-300'
                    )}>
                        <CardHeader className="pb-3 pt-4">
                        <div className={`mx-auto p-2 rounded-full bg-muted inline-block mb-2 ${event.color}`}>
                            <event.icon className="w-7 h-7" />
                        </div>
                        <CardTitle as="h4" className="text-lg font-semibold">{event.title}</CardTitle>
                        <CardDescription className="text-sm italic">{event.group}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow pt-0">
                        <p className="text-sm text-foreground/80" dangerouslySetInnerHTML={{ __html: event.description }}/>
                        </CardContent>
                    </Card>
                </div>
                 {/* Arrow Connector - only visible between items */}
                {index < timelineEvents.length - 1 && (
                    <div className={cn(
                         "flex-none flex items-center justify-center transition-opacity duration-500 ease-in-out",
                         isVisible ? `opacity-100` : 'opacity-0',
                         "my-4 md:my-0" // Margin for mobile, none for desktop
                        )}
                        style={{ transitionDelay: isVisible ? `${(index * 150) + 100}ms` : '0ms' }} // Delay arrow slightly
                        >
                        <ArrowRight className="w-6 h-6 text-accent hidden md:block" />
                        {/* Optional: Vertical Arrow for mobile? Or just rely on vertical spacing */}
                         {/* <ArrowDown className="w-6 h-6 text-accent md:hidden" /> */}
                    </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

