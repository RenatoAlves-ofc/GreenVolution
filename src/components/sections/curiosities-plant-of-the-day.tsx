'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Award, Droplet, Bone, CalendarHeart, RefreshCw } from 'lucide-react'; // Added RefreshCw icon
import { cn } from '@/lib/utils';


// Define types for data
type Curiosity = {
  title: string;
  fact: string;
  icon: React.ElementType;
};

type PlantOfTheDay = {
  name: string;
  scientificName: string;
  message: string;
};

// Sample Data (Replace with actual data fetching or CMS integration later)
const curiositiesData: Curiosity[] = [
  {
    title: 'Plantas Carnívoras',
    fact: 'Evoluíram em solos pobres em nutrientes, <strong class="font-semibold">capturando insetos</strong> para obter <i class="text-foreground/90">nitrogênio</i>.',
    icon: Bone, // Representing capture/consumption
  },
  {
    title: 'Plantas Medicinais',
    fact: 'Muitos medicamentos modernos derivam de compostos encontrados em plantas, como a <strong class="font-semibold">aspirina</strong> (<i class="text-foreground/90">salgueiro</i>).',
    icon: Droplet, // Representing extracts/medicine
  },
  {
    title: 'Plantas Recordistas',
    fact: 'A <strong class="font-semibold">Sequoia-gigante</strong> é a <u class="decoration-accent decoration-1 underline-offset-2">maior árvore em volume</u>, enquanto a <strong class="font-semibold">Vitória-régia</strong> possui a <u class="decoration-accent decoration-1 underline-offset-2">maior folha flutuante</u>.',
    icon: Award,
  },
   {
    title: 'Plantas do Deserto',
    fact: '<strong class="font-semibold">Cactos</strong> armazenam água em seus caules e possuem <i class="text-foreground/90">espinhos</i> (folhas modificadas) para <u class="decoration-accent decoration-1 underline-offset-2">reduzir a perda de água</u> e proteger contra herbívoros.',
    icon: Droplet, // Can reuse or find a more specific one
  },
  {
    title: 'Plantas Resilientes',
    fact: 'Algumas plantas sobrevivem a incêndios, rebrotando de raízes protegidas. A <strong class="font-semibold">resiliência</strong> é chave para a vida.',
    icon: Lightbulb,
  },
  {
    title: 'Plantas Noturnas',
    fact: 'Certas flores abrem à noite, <strong class="font-semibold">atraindo polinizadores noturnos</strong>. Oportunidades surgem quando menos esperamos.',
    icon: Lightbulb,
  },
  {
    title: 'Plantas e Comunicação',
    fact: 'Plantas comunicam-se por <strong class="font-semibold">sinais químicos</strong>, alertando umas às outras. A união faz a força.',
    icon: Lightbulb,
  },
  {
    title: 'Adaptações Extremas',
    fact: 'No deserto, plantas armazenam água, <strong class="font-semibold">maximizando recursos</strong>. Use o que você tem ao máximo.',
    icon: Lightbulb,
  },
];

const plantOfTheDayData: PlantOfTheDay[] = [ // Array for potential rotation
  {
    name: 'Girassol (Helianthus annuus)',
    scientificName: 'Helianthus annuus',
    message: 'Como o girassol, siga a luz, mesmo que o dia esteja nublado. Acredite no seu potencial e floresça!',
  },
   {
    name: 'Orquídea Fantasma (Dendrophylax lindenii)',
    scientificName: 'Dendrophylax lindenii',
    message: 'A beleza pode surgir nos lugares mais inesperados, mesmo sem raízes aparentes. Confie na sua singularidade!',
   },
    {
    name: 'Baobá (Adansonia)',
    scientificName: 'Adansonia',
    message: 'Seja como o Baobá, armazene sua força interior. Em tempos difíceis, você terá reservas para prosperar.',
   },
   {
    name: 'Vitória-Régia (Victoria amazonica)',
    scientificName: 'Victoria amazonica',
    message: 'Expanda-se e mostre sua força, como a Vitória-Régia que suporta tanto peso. Acredite na sua capacidade!',
   },
   {
    name: 'Sequoia (Sequoia sempervirens)',
    scientificName: 'Sequoia sempervirens',
    message: 'Busque o alto, como a Sequoia. Mesmo que a jornada seja longa, sua persistência trará grandes resultados.',
   },
    {
    name: 'Flor-Cadáver (Amorphophallus titanum)',
    scientificName: 'Amorphophallus titanum',
    message: 'Abrace sua individualidade, mesmo que você se sinta diferente. Sua singularidade é o que te destaca!',
   },
   {
    name: 'Dente-de-Leão (Taraxacum officinale)',
    scientificName: 'Taraxacum officinale',
    message: 'Como o Dente-de-Leão, espalhe suas ideias e sonhos. Deixe sua marca no mundo!',
   },
    {
    name: 'Bromélia (Bromeliaceae)',
    scientificName: 'Bromeliaceae',
    message: 'Adapte-se ao seu ambiente, como a Bromélia que encontra água nas alturas. Use sua inteligência para superar desafios!',
   },
    {
    name: 'Cacto (Cactaceae)',
    scientificName: 'Cactaceae',
    message: 'Conserve sua energia, como o Cacto no deserto. Use seus recursos com sabedoria!',
   },
];

export function CuriositiesPlantOfTheDay() {
    // State for the current Plant of the Day
    const [currentPlantIndex, setCurrentPlantIndex] = useState(0);
    const [currentPlant, setCurrentPlant] = useState<PlantOfTheDay | null>(null);
    const [curiosities, setCuriosities] = useState(curiositiesData);

    // Function to refresh curiosities
    const refreshCuriosities = () => {
      setCuriosities(prev => [...prev].sort(() => 0.5 - Math.random())); // Simple shuffle
    };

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

        // Initial shuffle
        setCuriosities(prev => [...prev].sort(() => 0.5 - Math.random()));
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
            Descubra <strong className="font-semibold text-foreground">fatos incríveis</strong> e encontre <i className="text-foreground/90">inspiração</i> na planta do dia!
          </p>
        </div>

        {/* Plant of the Day */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold tracking-tight text-center mb-8 flex items-center justify-center gap-2">
             <CalendarHeart className="w-7 h-7 text-accent"/> <strong className="font-semibold text-primary">Planta Inspiradora do Dia</strong>
          </h3>
          {currentPlant ? (
            <Card className="max-w-3xl mx-auto overflow-hidden shadow-lg border-accent border-2 bg-gradient-to-br from-card to-accent/10 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
              <div className="grid md:grid-cols-1 items-center">
                 <div className="p-6">
                  <CardTitle className="text-xl font-bold mb-2 text-primary">{currentPlant.name}</CardTitle>
                     <CardDescription className="text-base italic text-muted-foreground">{currentPlant.scientificName}</CardDescription>
                  <CardDescription className="text-base text-foreground/90 mt-4">{currentPlant.message}</CardDescription>
                   {/* "Editor Update" info - purely illustrative */}
                   <p className="text-xs text-muted-foreground mt-4 italic">
                      Inspiração diária do editor.
                   </p>
                </div>
              </div>
            </Card>
          ) : (
             /* Loading state or placeholder */
             <Card className="max-w-3xl mx-auto animate-pulse">
                <div className="grid md:grid-cols-1 items-center">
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
             <Button variant="ghost" size="icon" onClick={refreshCuriosities} className="rounded-full hover:bg-accent/10 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span className="sr-only">Recarregar Curiosidades</span>
             </Button>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curiosities.map((curiosity, index) => (
              <Card key={index} className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 ease-in-out flex flex-col group hover:-translate-y-1">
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
