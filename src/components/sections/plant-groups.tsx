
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
  CheckCircle, // Changed from CheckCircle2
  CircleX, // Changed from XCircle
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
        displayValue = value ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-500 shrink-0" /> : <CircleX className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 dark:text-red-500 shrink-0" />; // Responsive icon size, // Use CircleX and CircleCheck
        valueColor = value ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400';
        valueAlignment = 'justify-self-center'; // Center icons
    } else {
        // Wrap long habitat text
        const isLongText = label === featuresMap.habitat.label && value.length > 15; // Adjusted length check
        displayValue = <Badge variant="secondary" className={cn("text-[11px] sm:text-xs leading-tight h-auto py-0.5 px-1.5", isLongText ? "whitespace-normal text-right" : "whitespace-nowrap")}>{value}</Badge>; // Adjusted padding, leading, height
        valueColor = 'text-foreground/80';
    }

    return (
        <div key={label} className={cn(
            "grid grid-cols-[auto,1fr,auto] items-center gap-x-2 sm:gap-x-3 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-md", // Responsive padding and gap
            "hover:bg-muted/60 transition-colors duration-150" // Subtle hover effect
        )}>
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground justify-self-center" /> {/* Responsive icon size */}
            <span className="text-[11px] xs:text-xs sm:text-sm text-foreground/90">{label}</span> {/* Responsive text size */}
            <div className={cn("text-xs sm:text-sm font-medium", valueColor, valueAlignment)}> {/* Responsive text size */}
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
  }, []); // Keep dependencies empty

  return (
    <section
      id="plant-groups"
      ref={sectionRef}
      className={cn(
          "py-12 md:py-20 lg:py-24 bg-gradient-to-b from-background via-secondary/5 to-background transition-opacity duration-1000 ease-out", // Adjusted padding
          isVisible ? "opacity-100" : "opacity-0" // Apply fade-in based on visibility
      )}
       style={{ transitionDelay: isVisible ? '0ms' : '0ms' } as React.CSSProperties} // Removed section delay
    >
      <div className="container px-4 md:px-6">
        <div className={cn(
            "max-w-3xl mx-auto text-center mb-10 md:mb-12 lg:mb-16 transition-opacity-transform duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
           )}
           style={{ transitionDelay: isVisible ? '100ms' : '0ms' } as React.CSSProperties}
        > {/* Adjusted bottom margin, conditional animation */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-primary"> {/* Responsive heading */}
            Explore os <span className="underline decoration-accent decoration-2 underline-offset-4">Grandes Grupos Vegetais</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/80">
            Conheça as características únicas de <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> e <strong className="font-semibold text-foreground">Angiospermas</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto"> {/* Adjusted gap */}
          {plantGroupsData.map((group, index) => (
            <Card
              key={group.id}
              className={cn(
                  "flex flex-col overflow-hidden shadow-lg border-border/50 hover:shadow-xl transition-all duration-300 ease-in-out hover:border-primary/60 hover:-translate-y-1.5 group bg-card hover:scale-[1.02]", // Added hover:scale
                  // Apply staggered fade-in to cards once section is visible
                  "transition-opacity-transform duration-700 ease-out",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
              style={{ transitionDelay: isVisible ? `${150 + index * 150}ms` : '0ms' } as React.CSSProperties} // Adjusted stagger card animation delay
            >
              <CardHeader className="pb-3 sm:pb-4 pt-4 sm:pt-5 px-4 sm:px-6"> {/* Responsive padding */}
                <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold text-primary">{group.commonName}</CardTitle> {/* Responsive text */}
                <CardDescription className="italic text-muted-foreground text-xs sm:text-sm md:text-base">{group.scientificName}</CardDescription> {/* Responsive text */}
              </CardHeader>
              <CardContent className="flex-grow space-y-4 sm:space-y-5 px-4 sm:px-6 pb-4 sm:pb-5 pt-0"> {/* Responsive spacing & padding */}
                 <div className="relative aspect-[16/10] xs:aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden rounded-lg shadow-inner border mb-4 sm:mb-5"> {/* Adjusted aspect ratio & margin */}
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
                 <div className="text-sm sm:text-base text-foreground/90 prose prose-sm sm:prose-base dark:prose-invert max-w-none leading-relaxed" dangerouslySetInnerHTML={{ __html: group.description }} /> {/* Adjusted prose size */}

                <Separator className="my-3 sm:my-4 md:my-5" /> {/* Responsive margin */}

                <div className="space-y-1 sm:space-y-1.5"> {/* Responsive space */}
                   <h4 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-1.5 sm:mb-2 md:mb-2.5 flex items-center gap-1 sm:gap-1.5 pl-2 sm:pl-2.5"><Info size={12} className="sm:size-14"/> Características Chave:</h4> {/* Responsive margin, padding, gap, icon size */}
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
              <CardFooter className="bg-muted/40 p-3 sm:p-4 border-t mt-auto"> {/* Responsive padding */}
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="outline" size="sm" className="w-full hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-smooth text-xs sm:text-sm"> {/* Responsive text size */}
                       <BookOpen className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" /> {/* Responsive icon size and margin */}
                       Saiba Mais sobre {group.commonName}
                     </Button>
                   </DialogTrigger>
                   <DialogContent className="w-[95vw] sm:max-w-3xl lg:max-w-5xl max-h-[90svh] flex flex-col p-0"> {/* Responsive width, slightly larger max-width */}
                     <DialogHeader className="p-4 sm:p-6 pb-3 sm:pb-4 border-b sticky top-0 bg-background z-10 flex flex-row justify-between items-center shrink-0"> {/* Responsive padding, added shrink-0 */}
                        <div className="flex-grow min-w-0"> {/* Allow title to shrink */}
                           <DialogTitle className="text-base sm:text-lg md:text-2xl text-primary truncate">{group.commonName}</DialogTitle> {/* Responsive text size, truncate */}
                           <DialogDescription className="italic mt-0.5 sm:mt-1 text-xs sm:text-sm truncate">{group.scientificName}</DialogDescription> {/* Responsive text size and margin, truncate */}
                        </div>
                        {/* Explicit Close Button */}
                        <DialogClose asChild className="ml-2 shrink-0"> {/* Added margin left and shrink-0 */}
                          <Button variant="ghost" size="icon" className="rounded-full h-7 w-7 sm:h-8 sm:h-8"> {/* Responsive size */}
                            <CircleX className="h-4 w-4 sm:h-5 sm:h-5" /> {/* Changed to CircleX */}
                            <span className="sr-only">Fechar</span>
                          </Button>
                        </DialogClose>
                     </DialogHeader>
                     <div className="flex-grow overflow-y-auto p-4 sm:p-6 thin-scrollbar"> {/* Added scrollbar class, responsive padding */}
                        <PlantGroupDetails group={group} />
                     </div>
                   </DialogContent>
                 </Dialog>
              </CardFooter>
            </Card>
          ))}
        </div>
         <p className={cn(
             "text-center text-xs sm:text-sm text-muted-foreground mt-10 md:mt-12 max-w-3xl mx-auto transition-opacity-transform duration-700 ease-out",
             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: isVisible ? `${150 + plantGroupsData.length * 150 + 100}ms` : '0ms' } as React.CSSProperties}
         > {/* Responsive margin and text size, conditional animation */}
             Cada grupo apresenta uma vasta <i className="text-foreground/90 dark:text-foreground/85">diversidade interna</i>. As características aqui resumem os <strong className="font-semibold text-foreground">traços gerais distintivos</strong>.
         </p>
      </div>
    </section>
  );
}
