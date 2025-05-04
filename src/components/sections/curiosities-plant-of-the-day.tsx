
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Award, Droplet, Bone, CalendarHeart } from 'lucide-react'; // Added CalendarHeart for Plant of the Day
import { cn } from '@/lib/utils';


// Define types for data
type Curiosity = {
  title: string;
  fact: string;
  icon: React.ElementType;
  image: string;
  imageHint: string;
};

type PlantOfTheDay = {
  name: string;
  fact: string;
  image: string;
  imageHint: string;
};

// Sample Data (Replace with actual data fetching or CMS integration later)
const curiositiesData: Curiosity[] = [
  {
    title: 'Plantas Carnívoras',
    fact: 'Evoluíram em solos pobres em nutrientes, <strong class="font-semibold">capturando insetos</strong> para obter <i class="text-foreground/90">nitrogênio</i>.',
    icon: Bone, // Representing capture/consumption
    image: 'https://picsum.photos/seed/carnivorous/400/300',
    imageHint: 'carnivorous plant insect',
  },
  {
    title: 'Plantas Medicinais',
    fact: 'Muitos medicamentos modernos derivam de compostos encontrados em plantas, como a <strong class="font-semibold">aspirina</strong> (<i class="text-foreground/90">salgueiro</i>).',
    icon: Droplet, // Representing extracts/medicine
    image: 'https://picsum.photos/seed/medicinal/400/300',
    imageHint: 'herbs mortar pestle',
  },
  {
    title: 'Plantas Recordistas',
    fact: 'A <strong class="font-semibold">Sequoia-gigante</strong> é a <u class="decoration-accent decoration-1 underline-offset-2">maior árvore em volume</u>, enquanto a <strong class="font-semibold">Vitória-régia</strong> possui a <u class="decoration-accent decoration-1 underline-offset-2">maior folha flutuante</u>.',
    icon: Award,
    image: 'https://picsum.photos/seed/record/400/300',
    imageHint: 'giant sequoia tree',
  },
   {
    title: 'Plantas do Deserto',
    fact: '<strong class="font-semibold">Cactos</strong> armazenam água em seus caules e possuem <i class="text-foreground/90">espinhos</i> (folhas modificadas) para <u class="decoration-accent decoration-1 underline-offset-2">reduzir a perda de água</u> e proteger contra herbívoros.',
    icon: Droplet, // Can reuse or find a more specific one
    image: 'https://picsum.photos/seed/desert/400/300',
    imageHint: 'cactus desert sunset',
  },
];

const plantOfTheDayData: PlantOfTheDay[] = [ // Array for potential rotation
  {
    name: 'Girassol (Helianthus annuus)',
    fact: 'Segue o movimento do sol durante o dia (<strong class="font-semibold">heliotropismo</strong>) para <u class="decoration-accent decoration-1 underline-offset-2">maximizar a fotossíntese</u>.',
    image: 'https://picsum.photos/seed/sunflower/600/400',
    imageHint: 'sunflower field sun',
  },
   {
    name: 'Orquídea Fantasma (Dendrophylax lindenii)',
    fact: '<strong class="font-semibold">Não possui folhas</strong> e realiza fotossíntese através de suas <i class="text-foreground/90">raízes verdes achatadas</i>.',
    image: 'https://picsum.photos/seed/ghostorchid/600/400',
    imageHint: 'ghost orchid flower',
   },
    {
    name: 'Baobá (Adansonia)',
    fact: 'Conhecido como "<i class="text-foreground/90">árvore da vida</i>", armazena grandes quantidades de água em seu <strong class="font-semibold">tronco espesso</strong> para sobreviver em climas áridos.',
    image: 'https://picsum.photos/seed/baobab/600/400',
    imageHint: 'baobab tree africa sunset',
   },
];

export function CuriositiesPlantOfTheDay() {
    // State for the current Plant of the Day
    const [currentPlantIndex, setCurrentPlantIndex] = useState(0);
    const [currentPlant, setCurrentPlant] = useState<PlantOfTheDay | null>(null);

    // Effect to handle client-side randomization/selection
    useEffect(() => {
        // Select a random plant on initial client load to avoid hydration mismatch
        const randomIndex = Math.floor(Math.random() * plantOfTheDayData.length);
        setCurrentPlantIndex(randomIndex);
        setCurrentPlant(plantOfTheDayData[randomIndex]);

        // Optional: Implement rotation logic here (e.g., using setInterval)
        // const intervalId = setInterval(() => {
        //     setCurrentPlantIndex(prevIndex => (prevIndex + 1) % plantOfTheDayData.length);
        // }, 24 * 60 * 60 * 1000); // Change daily
        // return () => clearInterval(intervalId);

    }, []); // Empty dependency array ensures this runs once on mount (client-side)

    // Update currentPlant when index changes (needed if using interval rotation)
    useEffect(() => {
        setCurrentPlant(plantOfTheDayData[currentPlantIndex]);
    }, [currentPlantIndex]);


  return (
    <section id="curiosities" className="py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            <span className="underline decoration-accent decoration-2 underline-offset-4">Curiosidades</span> e <span className="underline decoration-accent decoration-2 underline-offset-4">Destaques</span> do Reino Vegetal
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Descubra <strong className="font-semibold text-foreground">fatos incríveis</strong> e conheça a <i className="text-foreground/90">planta em destaque</i> hoje!
          </p>
        </div>

        {/* Plant of the Day */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold tracking-tight text-center mb-8 flex items-center justify-center gap-2">
             <CalendarHeart className="w-7 h-7 text-accent"/> <strong className="font-semibold text-primary">Planta do Dia</strong>
          </h3>
          {currentPlant ? (
            <Card className="max-w-3xl mx-auto overflow-hidden shadow-lg border-accent border-2 bg-gradient-to-br from-card to-accent/10 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
              <div className="grid md:grid-cols-2 items-center">
                <div className="relative aspect-video md:aspect-auto md:h-full overflow-hidden">
                  <Image
                    src={currentPlant.image}
                    alt={`Imagem da Planta do Dia: ${currentPlant.name}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={currentPlant.imageHint}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority // Prioritize loading the main image
                    className="transition-transform duration-500 ease-in-out hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <CardTitle className="text-xl font-bold mb-2 text-primary">{currentPlant.name}</CardTitle>
                  <CardDescription className="text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: currentPlant.fact }} />
                   {/* "Editor Update" info - purely illustrative */}
                   <p className="text-xs text-muted-foreground mt-4 italic">
                      Atualizado manualmente pelo editor.
                   </p>
                </div>
              </div>
            </Card>
          ) : (
             /* Loading state or placeholder */
             <Card className="max-w-3xl mx-auto animate-pulse">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="bg-muted aspect-video md:aspect-auto md:h-64"></div>
                    <div className="p-6 space-y-3">
                        <div className="h-6 bg-muted rounded w-3/4"></div>
                        <div className="h-4 bg-muted rounded w-full"></div>
                        <div className="h-4 bg-muted rounded w-5/6"></div>
                    </div>
                </div>
             </Card>
          )}
        </div>

        {/* Curiosities Grid/Carousel */}
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-center mb-8 flex items-center justify-center gap-2">
            <Lightbulb className="w-7 h-7 text-accent"/> <strong className="font-semibold text-primary">Fatos Curiosos</strong>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curiositiesData.map((curiosity, index) => (
              <Card key={index} className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 ease-in-out flex flex-col group hover:-translate-y-1">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={curiosity.image}
                    alt={`Imagem sobre ${curiosity.title}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={curiosity.imageHint}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                  />
                </div>
                <CardHeader className="pb-2 pt-4 flex flex-row items-center gap-2">
                   <curiosity.icon className="w-5 h-5 text-primary transition-colors duration-300 group-hover:text-accent" />
                  <CardTitle className="text-lg font-semibold transition-colors duration-300 group-hover:text-primary">{curiosity.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-foreground/90" dangerouslySetInnerHTML={{ __html: curiosity.fact }}/>
                </CardContent>
              </Card>
            ))}
          </div>
            {/* Optional: Add Carousel controls if using a carousel library */}
        </div>

      </div>
    </section>
  );
}

