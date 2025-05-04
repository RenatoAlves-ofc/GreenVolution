
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Network, // For Vascular Tissue
  Package, // For Seeds
  Flower2, // For Flowers (using Flower2 as Flower is used elsewhere)
  Apple,   // For Fruits
  Droplets, // For Water Dependency
  Sprout,  // For Reproduction Type/Seed
  Info,
  CheckCircle2,
  XCircle,
  ExternalLink,
  BookOpen, // Icon for "Saiba Mais"
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { PlantGroupDetails } from './plant-group-details'; // Import the new details component
import type { PlantGroupData } from '@/types/plant-group-types'; // Import type from a shared file
import { plantGroupsData } from '@/data/plant-groups-data'; // Import data from a separate file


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
        displayValue = value ? <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500" /> : <XCircle className="w-5 h-5 text-red-600 dark:text-red-500" />;
        valueColor = value ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400';
    } else {
        displayValue = <Badge variant="secondary" className="text-xs">{value}</Badge>;
        valueColor = 'text-foreground/80';
    }

    return (
        <div key={label} className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-2 text-sm text-foreground/90">
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span>{label}</span>
            </div>
            <div className={cn("text-sm font-medium", valueColor)}>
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
          <p className="mt-4 text-lg text-foreground/80">
            Conheça as características únicas de <strong className="font-semibold text-foreground">Briófitas</strong>, <strong className="font-semibold text-foreground">Pteridófitas</strong>, <strong className="font-semibold text-foreground">Gimnospermas</strong> e <strong className="font-semibold text-foreground">Angiospermas</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {plantGroupsData.map((group) => (
            <Card key={group.id} className="flex flex-col overflow-hidden shadow-lg border-border/50 hover:shadow-xl transition-all duration-300 ease-in-out hover:border-primary/50 hover:-translate-y-1 group">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-primary">{group.commonName}</CardTitle>
                <CardDescription className="italic text-muted-foreground">{group.scientificName}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                 <div className="relative aspect-video w-full overflow-hidden rounded-md shadow-inner border">
                    <Image
                      src={group.image}
                      alt={`Imagem representativa de ${group.commonName}`}
                      fill
                      style={{ objectFit: 'cover' }}
                      className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint={group.imageHint}
                    />
                 </div>
                 {/* Apply bold and italic styling to descriptions */}
                 <p className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: group.description.replace(/avasculares|pioneiras|vasculares|sementes "nuas"|flores e frutos/g, '<strong>$&</strong>').replace(/musgos, hepáticas e antóceros|samambaias, avencas, cavalinhas e licopódios|pinheiros, cicadáceas, ginkgo e gnetófitos/g, '<i>$&</i>') }} />


                <Separator />

                <div className="space-y-1">
                   <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-1.5"><Info size={14}/> Características Chave:</h4>
                    {Object.entries(featuresMap).map(([key, { label, icon }]) =>
                        renderFeature(label, icon, group[key as keyof PlantGroupData])
                    )}
                    {/* Manual display for other features if needed */}
                    <div className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-muted/50 transition-colors">
                       <div className="flex items-center gap-2 text-sm text-foreground/90">
                          <Info className="w-4 h-4 text-muted-foreground" /> Fase Dominante
                       </div>
                        <Badge variant="outline" className="text-xs">{group.dominantPhase}</Badge>
                    </div>
                     <div className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-muted/50 transition-colors">
                       <div className="flex items-center gap-2 text-sm text-foreground/90">
                          <Info className="w-4 h-4 text-muted-foreground" /> Habitat Típico
                       </div>
                        <Badge variant="outline" className="text-xs">{group.habitat}</Badge>
                    </div>
                </div>

              </CardContent>
              <CardFooter className="bg-muted/30 p-4 border-t">
                 <Dialog>
                   <DialogTrigger asChild>
                     <Button variant="outline" size="sm" className="w-full">
                       <BookOpen className="mr-2 h-4 w-4" />
                       Saiba Mais
                     </Button>
                   </DialogTrigger>
                   <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                     <DialogHeader>
                       <DialogTitle className="text-2xl text-primary">{group.commonName}</DialogTitle>
                       <DialogDescription className="italic">{group.scientificName}</DialogDescription>
                     </DialogHeader>
                     <PlantGroupDetails group={group} />
                   </DialogContent>
                 </Dialog>
              </CardFooter>
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-8 max-w-3xl mx-auto">
             Cada grupo apresenta uma vasta <i className="text-foreground/90">diversidade interna</i>. As características aqui resumem os <strong className="font-semibold text-foreground">traços gerais distintivos</strong>.
         </p>
      </div>
    </section>
  );
}

