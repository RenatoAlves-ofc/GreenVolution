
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
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog'; // Removed DialogClose import
import { PlantGroupDetails } from './plant-group-details';
import type { PlantGroupData } from '@/types/plant-group-types';
import { plantGroupsData } from '@/data/plant-groups-data';


const featuresMap: { [K in keyof Partial<PlantGroupData>]: { label: string; icon: React.ElementType } } = {
    vascular: { label: 'Tecido Vascular', icon: Network },
    seeds: { label: 'Sementes', icon: Package },
    flowers: { label: 'Flores', icon: Flower2 },
    fruits: { label: 'Frutos', icon: Apple },
    waterForReproduction: { label: 'Dependência de Água (Rep.)', icon: Droplets },
    reproductionType: { label: 'Tipo de Reprodução', icon: Sprout },
};

const renderFeature = (label: string, icon: React.ElementType, value: boolean | string) => {
    const Icon = icon;
    let displayValue: React.ReactNode;
    let valueColor = '';

    if (typeof value === 'boolean') {
        displayValue = value ? <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 shrink-0" /> : <XCircle className="w-5 h-5 text-red-600 dark:text-red-500 shrink-0" />;
        valueColor = value ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400';
    } else {
        displayValue = <Badge variant="secondary" className="text-xs whitespace-nowrap">{value}</Badge>; // Ensure badge text doesn't wrap awkwardly
        valueColor = 'text-foreground/80';
    }

    return (
        // Use grid for better alignment of icon, label, and value
        <div key={label} className="grid grid-cols-[auto,1fr,auto] items-center gap-x-2 py-1.5 px-2 rounded hover:bg-muted/50 transition-colors">
            <Icon className="w-4 h-4 text-muted-foreground justify-self-center" />
            <span className="text-sm text-foreground/90">{label}</span>
            <div className={cn("text-sm font-medium justify-self-end", valueColor)}>
                {displayValue}
            </div>
        </div>
    );
};


export function PlantGroups() {
  return (
    <section id="plant-groups" className="py-16 md:py-24 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            Explore os <span className="underline decoration-accent decoration-2 underline-offset-4">Grandes Grupos Vegetais</span>
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-foreground/80"> {/* Slightly larger text */}
            Conheça as características únicas de <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> e <strong className="font-semibold text-foreground">Angiospermas</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {plantGroupsData.map((group) => (
            <Card key={group.id} className="flex flex-col overflow-hidden shadow-lg border-border/50 hover:shadow-xl transition-all duration-300 ease-in-out hover:border-primary/50 hover:-translate-y-1.5 group"> {/* Increased hover translate */}
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-primary">{group.commonName}</CardTitle>
                <CardDescription className="italic text-muted-foreground">{group.scientificName}</CardDescription>
              </CardHeader>
              {/* Adjusted CardContent padding */}
              <CardContent className="flex-grow space-y-4 px-6 pb-4 pt-0">
                 <div className="relative aspect-video w-full overflow-hidden rounded-md shadow-inner border mb-4"> {/* Added margin bottom */}
                    <Image
                      src={group.image}
                      alt={`Imagem representativa de ${group.commonName}`}
                      fill
                      style={{ objectFit: 'cover' }}
                      className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint={group.imageHint}
                      priority={['briofitas', 'pteridofitas'].includes(group.id)} // Prioritize loading images for the first groups
                    />
                 </div>
                 {/* Apply prose classes to description for consistency */}
                 <p className="text-base text-foreground/90 prose prose-sm sm:prose-base dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: group.description }} />

                <Separator />

                <div className="space-y-1">
                   <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-1.5"><Info size={14}/> Características Chave:</h4>
                    {Object.entries(featuresMap).map(([key, { label, icon }]) =>
                        renderFeature(label, icon, group[key as keyof PlantGroupData])
                    )}
                    {/* Manual display for other features */}
                    {renderFeature("Fase Dominante", Info, group.dominantPhase)}
                    {renderFeature("Habitat Típico", Info, group.habitat)}
                </div>

              </CardContent>
              {/* Adjusted Footer padding */}
              <CardFooter className="bg-muted/30 p-4 border-t">
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="outline" size="sm" className="w-full hover:bg-primary/10 hover:border-primary/50">
                       <BookOpen className="mr-2 h-4 w-4" />
                       Saiba Mais
                     </Button>
                   </DialogTrigger>
                   {/* Improved DialogContent styling */}
                   <DialogContent className="sm:max-w-3xl lg:max-w-4xl max-h-[90svh] flex flex-col p-0"> {/* Use svh, remove default padding */}
                     <DialogHeader className="p-6 pb-4 border-b sticky top-0 bg-background z-10"> {/* Sticky header */}
                       <DialogTitle className="text-2xl text-primary">{group.commonName}</DialogTitle>
                       <DialogDescription className="italic">{group.scientificName}</DialogDescription>
                       {/* Removed the duplicate DialogClose here */}
                       {/*
                       <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-20">
                         <XCircle className="h-5 w-5" />
                         <span className="sr-only">Fechar</span>
                       </DialogClose>
                       */}
                     </DialogHeader>
                     {/* Scrollable content area */}
                     <div className="flex-grow overflow-y-auto p-6">
                        <PlantGroupDetails group={group} />
                     </div>
                      {/* Optional sticky footer if needed later
                       <DialogFooter className="p-4 border-t sticky bottom-0 bg-background z-10">
                           <Button variant="outline" onClick={() => {/* Close logic }}>Fechar</Button>
                       </DialogFooter>
                      */}
                   </DialogContent>
                 </Dialog>
              </CardFooter>
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-10 max-w-3xl mx-auto"> {/* Increased margin-top */}
             Cada grupo apresenta uma vasta <i className="text-foreground/90">diversidade interna</i>. As características aqui resumem os <strong className="font-semibold text-foreground">traços gerais distintivos</strong>.
         </p>
      </div>
    </section>
  );
}
