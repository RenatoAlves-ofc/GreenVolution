
'use client';

import React from 'react';
import Image from 'next/image';
import {
  Network,
  Package,
  Flower2,
  Apple,
  Droplets,
  Sprout,
  Info,
  CheckCircle2,
  XCircle,
  BookOpen,
  CalendarDays, // Changed from Info for Dominant Phase
  MapPin, // Keep for Habitat
  Leaf, // Changed from Info for Reproduction Type
  Atom // For Vascular
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from '@/components/ui/dialog'; // Added DialogClose
import { PlantGroupDetails } from './plant-group-details';
import type { PlantGroupData } from '@/types/plant-group-types';
import { plantGroupsData } from '@/data/plant-groups-data';

// Updated featuresMap with more specific icons
const featuresMap: { [K in keyof Partial<PlantGroupData>]: { label: string; icon: React.ElementType } } = {
    vascular: { label: 'Tecido Vascular', icon: Atom },
    seeds: { label: 'Produz Sementes', icon: Package },
    flowers: { label: 'Produz Flores', icon: Flower2 },
    fruits: { label: 'Produz Frutos', icon: Apple },
    waterForReproduction: { label: 'Água para Reprodução', icon: Droplets },
    reproductionType: { label: 'Tipo de Reprodução', icon: Leaf }, // Changed icon
    dominantPhase: { label: 'Fase Dominante', icon: CalendarDays }, // Changed icon
    habitat: { label: 'Habitat Típico', icon: MapPin }, // Changed icon
};

const renderFeature = (label: string, icon: React.ElementType, value: boolean | string) => {
    const Icon = icon;
    let displayValue: React.ReactNode;
    let valueColor = '';
    let valueAlignment = 'justify-self-end text-right'; // Default alignment for badge/text

    if (typeof value === 'boolean') {
        displayValue = value ? <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 shrink-0" /> : <XCircle className="w-5 h-5 text-red-600 dark:text-red-500 shrink-0" />;
        valueColor = value ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400';
        valueAlignment = 'justify-self-center'; // Center icons
    } else {
        // Wrap long habitat text
        const isLongText = label === featuresMap.habitat.label && value.length > 20;
        displayValue = <Badge variant="secondary" className={cn("text-xs", isLongText ? "whitespace-normal text-right" : "whitespace-nowrap")}>{value}</Badge>;
        valueColor = 'text-foreground/80';
    }

    return (
        <div key={label} className={cn(
            "grid grid-cols-[auto,1fr,auto] items-center gap-x-3 py-2 px-2.5 rounded-md", // Adjusted padding and gap
            "hover:bg-muted/60 transition-colors duration-150" // Subtle hover effect
        )}>
            <Icon className="w-4 h-4 text-muted-foreground justify-self-center" />
            <span className="text-sm text-foreground/90">{label}</span>
            <div className={cn("text-sm font-medium", valueColor, valueAlignment)}>
                {displayValue}
            </div>
        </div>
    );
};


export function PlantGroups() {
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
          { threshold: 0.1 } // Trigger when 10% is visible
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
    <section
      id="plant-groups"
      ref={sectionRef}
      className={cn(
          "py-16 md:py-24 bg-gradient-to-b from-background via-secondary/5 to-background transition-opacity duration-1000 ease-out",
          isVisible ? "opacity-100" : "opacity-0" // Apply fade-in based on visibility
      )}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16"> {/* Increased bottom margin */}
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary animate-fade-in">
            Explore os <span className="underline decoration-accent decoration-2 underline-offset-4">Grandes Grupos Vegetais</span>
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-foreground/80 animate-fade-in" style={{ animationDelay: '150ms' }}>
            Conheça as características únicas de <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> e <strong className="font-semibold text-foreground">Angiospermas</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {plantGroupsData.map((group, index) => (
            <Card
              key={group.id}
              className={cn(
                  "flex flex-col overflow-hidden shadow-lg border-border/50 hover:shadow-xl transition-all duration-300 ease-in-out hover:border-primary/60 hover:-translate-y-1.5 group bg-card hover:scale-[1.02]", // Added hover:scale
                  // Apply staggered fade-in to cards once section is visible
                  isVisible ? "animate-fade-in" : "opacity-0"
              )}
              style={{ animationDelay: isVisible ? `${150 + index * 150}ms` : '0ms' }} // Adjusted stagger card animation delay
            >
              <CardHeader className="pb-4 pt-5"> {/* Adjusted padding */}
                <CardTitle className="text-2xl font-bold text-primary">{group.commonName}</CardTitle>
                <CardDescription className="italic text-muted-foreground">{group.scientificName}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-5 px-6 pb-5 pt-0"> {/* Adjusted spacing & padding */}
                 <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg shadow-inner border mb-5"> {/* Adjusted aspect ratio & margin */}
                    <Image
                      src={group.image}
                      alt={`Imagem representativa de ${group.commonName}`}
                      fill
                      style={{ objectFit: 'cover' }}
                      className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint={group.imageHint}
                      priority={['briofitas', 'pteridofitas'].includes(group.id)}
                    />
                 </div>
                 <p className="text-base text-foreground/90 prose prose-sm sm:prose-base dark:prose-invert max-w-none leading-relaxed" dangerouslySetInnerHTML={{ __html: group.description }} /> {/* Added leading-relaxed */}

                <Separator className="my-5" /> {/* Added margin */}

                <div className="space-y-1.5"> {/* Slightly reduced space */}
                   <h4 className="text-sm font-semibold text-muted-foreground mb-2.5 flex items-center gap-1.5 pl-2.5"><Info size={14}/> Características Chave:</h4> {/* Adjusted margin and padding */}
                    {Object.entries(featuresMap)
                        .filter(([key]) => key !== 'dominantPhase' && key !== 'habitat' && key !== 'reproductionType') // Filter out manually rendered ones initially
                        .map(([key, { label, icon }]) =>
                        renderFeature(label, icon, group[key as keyof PlantGroupData])
                    )}
                    {/* Manually render specific features at the end */}
                    {renderFeature(featuresMap.dominantPhase.label, featuresMap.dominantPhase.icon, group.dominantPhase)}
                    {renderFeature(featuresMap.reproductionType.label, featuresMap.reproductionType.icon, group.reproductionType)}
                    {renderFeature(featuresMap.habitat.label, featuresMap.habitat.icon, group.habitat)}
                </div>

              </CardContent>
              <CardFooter className="bg-muted/40 p-4 border-t mt-auto"> {/* Added mt-auto */}
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="outline" size="sm" className="w-full hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-smooth"> {/* Added hover text color */}
                       <BookOpen className="mr-2 h-4 w-4" />
                       Saiba Mais sobre {group.commonName}
                     </Button>
                   </DialogTrigger>
                   <DialogContent className="sm:max-w-3xl lg:max-w-5xl max-h-[90svh] flex flex-col p-0"> {/* Slightly larger max-width */}
                     <DialogHeader className="p-6 pb-4 border-b sticky top-0 bg-background z-10 flex flex-row justify-between items-center">
                        <div>
                           <DialogTitle className="text-2xl text-primary">{group.commonName}</DialogTitle>
                           <DialogDescription className="italic mt-1">{group.scientificName}</DialogDescription>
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
                        <PlantGroupDetails group={group} />
                     </div>
                   </DialogContent>
                 </Dialog>
              </CardFooter>
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-12 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: `${150 + plantGroupsData.length * 150 + 100}ms` }}> {/* Delayed paragraph fade-in */}
             Cada grupo apresenta uma vasta <i className="text-foreground/90">diversidade interna</i>. As características aqui resumem os <strong className="font-semibold text-foreground">traços gerais distintivos</strong>.
         </p>
      </div>
    </section>
  );
}
