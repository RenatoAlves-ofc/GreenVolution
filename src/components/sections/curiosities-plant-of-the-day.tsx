'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Award, Droplet, Bone, CalendarHeart } from 'lucide-react'; // Added CalendarHeart for Plant of the Day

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
    fact: 'Evoluíram em solos pobres em nutrientes, capturando insetos para obter nitrogênio.',
    icon: Bone, // Representing capture/consumption
    image: 'https://picsum.photos/seed/carnivorous/400/300',
    imageHint: 'carnivorous plant insect',
  },
  {
    title: 'Plantas Medicinais',
    fact: 'Muitos medicamentos modernos derivam de compostos encontrados em plantas, como a aspirina (salgueiro).',
    icon: Droplet, // Representing extracts/medicine
    image: 'https://picsum.photos/seed/medicinal/400/300',
    imageHint: 'herbs mortar pestle',
  },
  {
    title: 'Plantas Recordistas',
    fact: 'A Sequoia-gigante é a maior árvore em volume, enquanto a Vitória-régia possui a maior folha flutuante.',
    icon: Award,
    image: 'https://picsum.photos/seed/record/400/300',
    imageHint: 'giant sequoia tree',
  },
   {
    title: 'Plantas do Deserto',
    fact: 'Cactos armazenam água em seus caules e possuem espinhos (folhas modificadas) para reduzir a perda de água e proteger contra herbívoros.',
    icon: Droplet, // Can reuse or find a more specific one
    image: 'https://picsum.photos/seed/desert/400/300',
    imageHint: 'cactus desert sunset',
  },
];

const plantOfTheDayData: PlantOfTheDay[] = [ // Array for potential rotation
  {
    name: 'Girassol (Helianthus annuus)',
    fact: 'Segue o movimento do sol durante o dia (heliotropismo) para maximizar a fotossíntese.',
    image: 'https://picsum.photos/seed/sunflower/600/400',
    imageHint: 'sunflower field sun',
  },
   {
    name: 'Orquídea Fantasma (Dendrophylax lindenii)',
    fact: 'Não possui folhas e realiza fotossíntese através de suas raízes verdes achatadas.',
    image: 'https://picsum.photos/seed/ghostorchid/600/400',
    imageHint: 'ghost orchid flower',
   },
    {
    name: 'Baobá (Adansonia)',
    fact: 'Conhecido como "árvore da vida", armazena grandes quantidades de água em seu tronco espesso para sobreviver em climas áridos.',
    image: 'https://picsum.photos/seed/baobab/600/400',
    imageHint: 'baobab tree africa sunset',
   },
];

export function CuriositiesPlantOfTheDay() {
    // State for the current Plant of the Day
    const [currentPlantIndex, setCurrentPlantIndex] = useState(0);
    const [currentPlant, setCurrentPlant] = useState&lt;PlantOfTheDay | null&gt;(null);

    // Effect to handle client-side randomization/selection
    useEffect(() =&gt; {
        // Select a random plant on initial client load to avoid hydration mismatch
        const randomIndex = Math.floor(Math.random() * plantOfTheDayData.length);
        setCurrentPlantIndex(randomIndex);
        setCurrentPlant(plantOfTheDayData[randomIndex]);

        // Optional: Implement rotation logic here (e.g., using setInterval)
        // const intervalId = setInterval(() =&gt; {
        //     setCurrentPlantIndex(prevIndex =&gt; (prevIndex + 1) % plantOfTheDayData.length);
        // }, 24 * 60 * 60 * 1000); // Change daily
        // return () =&gt; clearInterval(intervalId);

    }, []); // Empty dependency array ensures this runs once on mount (client-side)

    // Update currentPlant when index changes (needed if using interval rotation)
    useEffect(() =&gt; {
        setCurrentPlant(plantOfTheDayData[currentPlantIndex]);
    }, [currentPlantIndex]);


  return (
    &lt;section id="curiosities" className="py-16 md:py-24 bg-background"&gt;
      &lt;div className="container px-4 md:px-6"&gt;
        &lt;div className="max-w-3xl mx-auto text-center mb-12"&gt;
          &lt;h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary"&gt;
            Curiosidades e Destaques do Reino Vegetal
          &lt;/h2&gt;
          &lt;p className="mt-4 text-lg text-foreground/80"&gt;
            Descubra fatos incríveis e conheça a planta em destaque hoje!
          &lt;/p&gt;
        &lt;/div&gt;

        &lt;!-- Plant of the Day --&gt;
        &lt;div className="mb-16"&gt;
          &lt;h3 className="text-2xl font-semibold tracking-tight text-center mb-8 flex items-center justify-center gap-2"&gt;
             &lt;CalendarHeart className="w-7 h-7 text-accent"/&gt; Planta do Dia
          &lt;/h3&gt;
          {currentPlant ? (
            &lt;Card className="max-w-3xl mx-auto overflow-hidden shadow-lg border-accent border-2 bg-gradient-to-br from-card to-accent/10"&gt;
              &lt;div className="grid md:grid-cols-2 items-center"&gt;
                &lt;div className="relative aspect-video md:aspect-auto md:h-full"&gt;
                  &lt;Image
                    src={currentPlant.image}
                    alt={`Imagem da Planta do Dia: ${currentPlant.name}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={currentPlant.imageHint}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority // Prioritize loading the main image
                  /&gt;
                &lt;/div&gt;
                &lt;div className="p-6"&gt;
                  &lt;CardTitle className="text-xl font-bold mb-2 text-primary"&gt;{currentPlant.name}&lt;/CardTitle&gt;
                  &lt;CardDescription className="text-base text-foreground/90"&gt;
                    {currentPlant.fact}
                  &lt;/CardDescription&gt;
                   &lt;!-- "Editor Update" info - purely illustrative --&gt;
                   &lt;p className="text-xs text-muted-foreground mt-4 italic"&gt;
                      Atualizado manualmente pelo editor.
                   &lt;/p&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/Card&gt;
          ) : (
             &lt;!-- Loading state or placeholder --&gt;
             &lt;Card className="max-w-3xl mx-auto animate-pulse"&gt;
                &lt;div className="grid md:grid-cols-2 items-center"&gt;
                    &lt;div className="bg-muted aspect-video md:aspect-auto md:h-64"&gt;&lt;/div&gt;
                    &lt;div className="p-6 space-y-3"&gt;
                        &lt;div className="h-6 bg-muted rounded w-3/4"&gt;&lt;/div&gt;
                        &lt;div className="h-4 bg-muted rounded w-full"&gt;&lt;/div&gt;
                        &lt;div className="h-4 bg-muted rounded w-5/6"&gt;&lt;/div&gt;
                    &lt;/div&gt;
                &lt;/div&gt;
             &lt;/Card&gt;
          )}
        &lt;/div&gt;

        &lt;!-- Curiosities Grid/Carousel --&gt;
        &lt;div&gt;
          &lt;h3 className="text-2xl font-semibold tracking-tight text-center mb-8 flex items-center justify-center gap-2"&gt;
            &lt;Lightbulb className="w-7 h-7 text-accent"/&gt; Fatos Curiosos
          &lt;/h3&gt;
          &lt;div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"&gt;
            {curiositiesData.map((curiosity, index) =&gt; (
              &lt;Card key={index} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"&gt;
                &lt;div className="relative aspect-video"&gt;
                  &lt;Image
                    src={curiosity.image}
                    alt={`Imagem sobre ${curiosity.title}`}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={curiosity.imageHint}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  /&gt;
                &lt;/div&gt;
                &lt;CardHeader className="pb-2 pt-4 flex flex-row items-center gap-2"&gt;
                   &lt;curiosity.icon className="w-5 h-5 text-primary" /&gt;
                  &lt;CardTitle className="text-lg font-semibold"&gt;{curiosity.title}&lt;/CardTitle&gt;
                &lt;/CardHeader&gt;
                &lt;CardContent className="flex-grow"&gt;
                  &lt;p className="text-sm text-foreground/90"&gt;{curiosity.fact}&lt;/p&gt;
                &lt;/CardContent&gt;
              &lt;/Card&gt;
            ))}
          &lt;/div&gt;
            &lt;!-- Optional: Add Carousel controls if using a carousel library --&gt;
        &lt;/div&gt;

      &lt;/div&gt;
    &lt;/section&gt;
  );
}
