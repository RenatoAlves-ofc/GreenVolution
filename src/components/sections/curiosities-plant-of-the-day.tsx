
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Award, Droplet, Bone, CalendarHeart, RefreshCw, CircleHelp, Leaf } from 'lucide-react'; // Using CircleHelp instead of Bone for carnivourous plants
import { Skeleton } from '@/components/ui/skeleton'; // Import Skeleton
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

// Helper function to format text (bold, italic, underline) - Moved outside component
function formatText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-foreground/90 dark:text-foreground/85">$1</em>') // Use <em> for italics with adjusted dark mode contrast
    .replace(/__(.*?)__/g, '<u class="decoration-accent decoration-1 underline-offset-2">$1</u>');
}


// Sample Data (Enhanced and expanded)
const allCuriositiesData: Curiosity[] = [
  {
    title: 'Plantas Carnívoras',
    fact: 'Evoluíram em solos **pobres em nutrientes**, <strong class="font-semibold">capturando insetos</strong> para obter *nitrogênio*.',
    icon: CircleHelp, // Using CircleHelp icon
  },
  {
    title: 'Plantas Medicinais',
    fact: 'Muitos remédios modernos derivam de compostos vegetais, como a <strong class="font-semibold">aspirina</strong> (do *salgueiro*).',
    icon: Droplet,
  },
  {
    title: 'Plantas Recordistas',
    fact: 'A <strong class="font-semibold">Sequoia-gigante</strong> é a __maior árvore em volume__, enquanto a *Vitória-régia* tem a __maior folha flutuante__.',
    icon: Award,
  },
   {
    title: 'Plantas do Deserto',
    fact: '<strong class="font-semibold">Cactos</strong> armazenam água nos caules e têm *espinhos* (folhas modificadas) para __reduzir a perda d\'água__.',
    icon: Leaf, // Changed to Leaf icon for relevance
  },
  {
    title: 'Fósseis Vivos',
    fact: 'O *Ginkgo biloba* é uma árvore cujos fósseis datam de 270 milhões de anos, um __testemunho da resistência__.',
    icon: Award,
  },
  {
    title: 'Mimetismo Vegetal',
    fact: 'Algumas *orquídeas* imitam insetos fêmeas para <strong class="font-semibold">atrair machos</strong> e garantir a polinização.',
    icon: Lightbulb,
  },
  {
    title: 'Movimento Rápido',
    fact: 'A "planta sensível" (*Mimosa pudica*) fecha suas folhas ao toque como __mecanismo de defesa__ contra herbívoros.',
    icon: Lightbulb,
  },
   {
    title: 'Gigantes Submarinos',
    fact: 'Algas como o *Kelp* podem crescer até <strong class="font-semibold">60 cm por dia</strong>, formando vastas florestas submarinas.',
    icon: Award,
   },
  {
    title: 'Comunicação Química',
    fact: 'Plantas podem liberar <strong class="font-semibold">compostos voláteis</strong> para __alertar vizinhas__ sobre ataques de herbívoros.',
    icon: Lightbulb,
  },
  {
    title: 'Flores Noturnas',
    fact: 'A *Dama-da-noite* abre suas flores à noite, exalando perfume para __atrair mariposas polinizadoras__.',
    icon: Lightbulb,
  },
    {
    title: 'Raízes Aéreas',
    fact: 'Orquídeas epífitas possuem *velame*, uma camada de células mortas nas raízes que __absorve umidade do ar__.',
    icon: Droplet,
  },
   {
    title: 'Defesa com Látex',
    fact: 'Muitas plantas, como a *seringueira*, produzem látex que __atua como defesa__ contra insetos e patógenos.',
    icon: Droplet,
   },
];

const plantOfTheDayData: PlantOfTheDay[] = [
  {
    name: 'Girassol (Helianthus annuus)',
    scientificName: 'Helianthus annuus',
    message: 'Como o girassol, <strong class="font-semibold">siga a luz</strong>, mesmo nos dias nublados. __Acredite no seu potencial__ e floresça!',
  },
   {
    name: 'Orquídea Fantasma (Dendrophylax lindenii)',
    scientificName: 'Dendrophylax lindenii',
    message: 'A beleza pode surgir nos lugares mais <strong class="font-semibold">inesperados</strong>, mesmo sem raízes aparentes. __Confie na sua singularidade!__',
   },
    {
    name: 'Baobá (Adansonia)',
    scientificName: 'Adansonia',
    message: 'Seja como o Baobá, <strong class="font-semibold">armazene sua força</strong> interior. Em tempos difíceis, você terá __reservas para prosperar__.',
   },
   {
    name: 'Vitória-Régia (Victoria amazonica)',
    scientificName: 'Victoria amazonica',
    message: '<strong class="font-semibold">Expanda-se</strong> e mostre sua força, como a Vitória-Régia que suporta tanto peso. __Acredite na sua capacidade!__',
   },
   {
    name: 'Sequoia (Sequoiadendron giganteum)', // Corrected scientific name slightly
    scientificName: 'Sequoiadendron giganteum',
    message: 'Busque o alto, como a Sequoia. Mesmo que a jornada seja longa, sua <strong class="font-semibold">persistência</strong> trará __grandes resultados__.',
   },
    {
    name: 'Flor-Cadáver (Amorphophallus titanum)',
    scientificName: 'Amorphophallus titanum',
    message: '<strong class="font-semibold">Abrace sua individualidade</strong>, mesmo que pareça diferente. Sua __singularidade é o que te destaca!__',
   },
   {
    name: 'Dente-de-Leão (Taraxacum officinale)',
    scientificName: 'Taraxacum officinale',
    message: 'Como o Dente-de-Leão, <strong class="font-semibold">espalhe suas sementes</strong> (ideias e sonhos). __Deixe sua marca no mundo!__',
   },
    {
    name: 'Bromélia (Bromeliaceae)',
    scientificName: 'Bromeliaceae',
    message: '<strong class="font-semibold">Adapte-se</strong> ao ambiente, como a Bromélia que encontra água nas alturas. Use sua __inteligência para superar desafios!__',
   },
   {
    name: 'Cacto (Cactaceae)',
    scientificName: 'Cactaceae',
    message: '<strong class="font-semibold">Conserve sua energia</strong>, como o Cacto no deserto. __Use seus recursos com sabedoria!__',
   },
    {
    name: 'Musgo (Bryophyta)',
    scientificName: 'Bryophyta',
    message: 'Pequeno mas <strong class="font-semibold">resiliente</strong>, o musgo prospera onde outros não conseguem. Encontre força na __humildade e adaptabilidade__.',
   },
    {
    name: 'Ginkgo Biloba',
    scientificName: 'Ginkgo biloba',
    message: 'Como o Ginkgo, um fóssil vivo, <strong class="font-semibold">conecte-se com sua história</strong> e resista às mudanças. Sua __herança é sua força__.',
    },
    {
    name: 'Bambu (Bambusoideae)',
    scientificName: 'Bambusoideae',
    message: 'Seja <strong class="font-semibold">flexível</strong> como o bambu, que se curva com o vento mas não quebra. A __flexibilidade é essencial__ para o crescimento.',
   },
];

const NUMBER_OF_VISIBLE_CURIOSITIES = 4;

export function CuriositiesPlantOfTheDay() {
    const [currentPlantIndex, setCurrentPlantIndex] = useState(0);
    const [currentPlant, setCurrentPlant] = useState<PlantOfTheDay | null>(null);
    const [visibleCuriosities, setVisibleCuriosities] = useState<Curiosity[]>([]);
    const [shuffledCuriosities, setShuffledCuriosities] = useState([...allCuriositiesData]);
    const [isRefreshing, setIsRefreshing] = useState(false); // State for refresh animation
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = React.useRef<HTMLDivElement>(null);
    const [hasMounted, setHasMounted] = useState(false); // Track client mount

    // Ensure randomization happens only client-side
    useEffect(() => {
      setHasMounted(true);
      const randomIndex = Math.floor(Math.random() * plantOfTheDayData.length);
      setCurrentPlantIndex(randomIndex);
      // setCurrentPlant is handled by the next useEffect based on currentPlantIndex and hasMounted
      refreshCuriosities(); // Initial shuffle on mount
    }, []); // Empty dependency array ensures this runs only once on mount

    const shuffleArray = (array: any[]) => {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }
        return array;
    };

    const refreshCuriosities = () => {
      if (!hasMounted) return; // Don't run shuffle on server
      setIsRefreshing(true); // Start animation
      // Add a small delay for visual feedback before changing content
      setTimeout(() => {
          const newlyShuffled = shuffleArray([...allCuriositiesData]);
          setShuffledCuriosities(newlyShuffled);
          setVisibleCuriosities(newlyShuffled.slice(0, NUMBER_OF_VISIBLE_CURIOSITIES));
          setIsRefreshing(false); // End animation
      }, 300); // 300ms delay
    };

    useEffect(() => {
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

    // Update currentPlant when index changes or when component mounts client-side
    useEffect(() => {
        if (hasMounted) {
           // Ensure index is valid before accessing data
           if (currentPlantIndex >= 0 && currentPlantIndex < plantOfTheDayData.length) {
                setCurrentPlant(plantOfTheDayData[currentPlantIndex]);
           } else {
               // Handle invalid index, perhaps reset to 0 or log error
               console.warn("Invalid plant index:", currentPlantIndex);
               setCurrentPlantIndex(0); // Reset to 0 as a fallback
               setCurrentPlant(plantOfTheDayData[0]);
           }
        }
    }, [currentPlantIndex, hasMounted]); // Dependency array includes hasMounted


  return (
    <section
      id="curiosities"
      ref={sectionRef}
      className={cn(
          "py-12 md:py-20 lg:py-24 bg-background transition-opacity duration-1000 ease-out", // Adjusted padding
           isVisible ? "opacity-100" : "opacity-0" // Apply fade-in based on visibility
      )}
      style={{ transitionDelay: isVisible ? '300ms' : '0ms' } as React.CSSProperties} // Section fade-in delay, using transitionDelay
    >
      <div className="container px-4 md:px-6">
        <div className={cn(
            "max-w-3xl mx-auto text-center mb-10 md:mb-12 lg:mb-16 transition-opacity-transform duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
           )}
           style={{ transitionDelay: isVisible ? '100ms' : '0ms' } as React.CSSProperties}
        > {/* Adjusted margin, conditional animation */}
           {/* Simplified Heading */}
           <Lightbulb className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto text-accent mb-2 md:mb-3 lg:mb-4"/> {/* Responsive size, removed animation class */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-foreground"> {/* Use foreground */}
            <span className="heading-accent underline decoration-accent decoration-2 underline-offset-4">Inspiração</span> e <span className="heading-accent underline decoration-accent decoration-2 underline-offset-4">Curiosidades</span> Vegetais
          </h2>
          <p className="mt-3 sm:mt-4 text-lg sm:text-xl text-foreground/85 dark:text-foreground/90"> {/* Responsive text, adjusted opacity */}
            Descubra <strong className="font-semibold text-foreground">fatos incríveis</strong> e encontre <i className="text-foreground/90 dark:text-foreground/85">inspiração</i> na planta do dia!
          </p>
        </div>

        {/* Plant of the Day */}
        <div className={cn("mb-12 md:mb-16 lg:mb-20 transition-opacity-transform duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")} style={{ transitionDelay: isVisible ? '200ms' : '0ms' } as React.CSSProperties}> {/* Adjusted delay and margin, conditional animation */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-center mb-6 md:mb-8 flex items-center justify-center gap-2 text-foreground"> {/* Responsive text and margin, ensure text-foreground */}
             <CalendarHeart className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-accent"/> <strong className="font-semibold text-foreground dark:text-foreground">Planta Inspiradora do Dia</strong>
          </h3>
           {hasMounted && currentPlant ? ( // Render only after mount and if currentPlant is available
            <Card className="max-w-2xl mx-auto overflow-hidden shadow-lg border-accent/50 border bg-gradient-to-br from-card via-card to-accent/5 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]"> {/* Added hover scale */}
              <div className="p-5 sm:p-6 md:p-8"> {/* Increased padding */}
                <CardTitle as="h4" className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-1.5 text-foreground">{currentPlant.name}</CardTitle> {/* Responsive text */}
                <CardDescription className="text-xs sm:text-sm italic text-muted-foreground mb-3 sm:mb-4">{currentPlant.scientificName}</CardDescription> {/* Responsive text */}
                {/* Use prose for better text formatting */}
                <div
                    className="text-base text-foreground/90 dark:text-foreground/95 leading-relaxed prose prose-sm sm:prose-base dark:prose-invert max-w-none" // Adjusted opacity, ensured dark mode has better contrast
                    dangerouslySetInnerHTML={{ __html: formatText(currentPlant.message) }}
                />
              </div>
            </Card>
          ) : (
             <Card className="max-w-2xl mx-auto animate-pulse bg-muted/50">
                <div className="p-5 sm:p-6 md:p-8 space-y-3 sm:space-y-4"> {/* Responsive padding and spacing */}
                    <Skeleton className="h-6 bg-muted rounded w-3/4"/>
                    <Skeleton className="h-4 bg-muted rounded w-1/2"/>
                    <Skeleton className="h-4 bg-muted rounded w-full"/>
                    <Skeleton className="h-4 bg-muted rounded w-5/6"/>
                </div>
             </Card>
          )}
        </div>

        {/* Curiosities Grid */}
        <div className={cn("transition-opacity-transform duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")} style={{ transitionDelay: isVisible ? '300ms' : '0ms' } as React.CSSProperties}> {/* Adjusted delay, conditional animation */}
           <div className="flex items-center justify-center gap-2 mb-6 md:mb-8"> {/* Use items-center for vertical alignment */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-center text-foreground"> {/* Responsive text, ensure text-foreground */}
              <strong className="font-semibold text-foreground dark:text-foreground">Fatos Curiosos</strong>
            </h3>
             <Button variant="ghost" size="icon" onClick={refreshCuriosities} className="rounded-full hover:bg-accent/10 transition-colors h-7 w-7 sm:h-8 sm:w-8" aria-label="Recarregar Curiosidades" disabled={isRefreshing || !hasMounted}> {/* Responsive size, disable until mounted */}
                <RefreshCw className={cn("w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground", isRefreshing && "animate-spin")} /> {/* Responsive icon size */}
             </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto"> {/* Responsive gap */}
            {hasMounted && visibleCuriosities.length > 0 ? ( // Render only after mount
                visibleCuriosities.map((curiosity, index) => (
                <Card key={`${curiosity.title}-${index}`} className={cn(
                    "overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 ease-in-out flex flex-col group hover:-translate-y-1 bg-card hover:scale-[1.03]", // Added hover scale
                     // Apply staggered fade-in to curiosity cards once section is visible
                     "transition-opacity-transform duration-700 ease-out",
                     isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                   )}
                   style={{ transitionDelay: isVisible ? `${350 + index * 100}ms` : '0ms' } as React.CSSProperties} // Adjusted stagger animation delay
                >
                    <CardHeader className="pb-1.5 sm:pb-2 pt-3 sm:pt-4 flex flex-row items-center gap-2 sm:gap-3 px-3 sm:px-4"> {/* Responsive padding and gap */}
                      <curiosity.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary transition-colors duration-300 group-hover:text-accent shrink-0" /> {/* Responsive icon size, Added shrink-0 */}
                      <CardTitle as="h4" className="text-sm sm:text-base font-semibold text-foreground transition-colors duration-300 group-hover:text-foreground">{curiosity.title}</CardTitle> {/* Responsive text size */}
                    </CardHeader>
                    <CardContent className="flex-grow pt-0 pb-3 sm:pb-4 px-3 sm:px-4"> {/* Responsive padding */}
                      {/* Use prose for better text formatting */}
                      <div className="text-xs sm:text-sm text-foreground/90 dark:text-foreground/90 leading-relaxed prose prose-xs sm:prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: formatText(curiosity.fact) }}/> {/* Responsive prose, adjusted opacity */}
                    </CardContent>
                </Card>
                ))
            ) : (
                // Loading skeletons (can show these before mount too)
                Array.from({ length: NUMBER_OF_VISIBLE_CURIOSITIES }).map((_, index) => (
                    <Card key={`skeleton-${index}`} className="overflow-hidden shadow-md flex flex-col animate-pulse bg-muted/50">
                        <CardHeader className="pb-1.5 sm:pb-2 pt-3 sm:pt-4 flex flex-row items-center gap-2 sm:gap-3 px-3 sm:px-4"> {/* Responsive padding and gap */}
                            <Skeleton className="w-5 h-5 rounded-full"/>
                            <Skeleton className="h-5 w-3/4"/>
                        </CardHeader>
                        <CardContent className="flex-grow pt-0 pb-3 sm:pb-4 px-3 sm:px-4 space-y-1.5 sm:space-y-2"> {/* Responsive padding and space */}
                            <Skeleton className="h-4 w-full"/>
                            <Skeleton className="h-4 w-5/6"/>
                        </CardContent>
                    </Card>
                ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
