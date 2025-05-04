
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
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

type PlantGroupData = {
  id: string;
  commonName: string;
  scientificName: string;
  description: string;
  image: string;
  imageHint: string;
  vascular: boolean;
  seeds: boolean;
  flowers: boolean;
  fruits: boolean;
  reproduction: 'Esporos' | 'Sementes';
  waterForReproduction: boolean;
  dominantPhase: 'Gametófito' | 'Esporófito';
  habitat: string;
};

const plantGroupsData: PlantGroupData[] = [
  {
    id: 'briofitas',
    commonName: 'Briófitas',
    scientificName: 'Bryophyta sensu lato',
    description: 'Pequenas plantas avasculares, pioneiras na colonização terrestre. Incluem musgos, hepáticas e antóceros.',
    image: 'https://picsum.photos/seed/briofitas/400/300',
    imageHint: 'moss close up rocks',
    vascular: false,
    seeds: false,
    flowers: false,
    fruits: false,
    reproduction: 'Esporos',
    waterForReproduction: true,
    dominantPhase: 'Gametófito',
    habitat: 'Úmido/Sombra',
  },
  {
    id: 'pteridofitas',
    commonName: 'Pteridófitas',
    scientificName: 'Pteridophyta / Monilophyta',
    description: 'Primeiras plantas vasculares, permitindo maior porte. Incluem samambaias, avencas e cavalinhas.',
    image: 'https://picsum.photos/seed/pteridofitas/400/300',
    imageHint: 'fern leaves forest floor',
    vascular: true,
    seeds: false,
    flowers: false,
    fruits: false,
    reproduction: 'Esporos',
    waterForReproduction: true,
    dominantPhase: 'Esporófito',
    habitat: 'Úmido/Sombra',
  },
  {
    id: 'gimnospermas',
    commonName: 'Gimnospermas',
    scientificName: 'Gymnospermae',
    description: 'Plantas vasculares com sementes "nuas" (sem frutos). Incluem pinheiros, cicadáceas e ginkgo.',
    image: 'https://picsum.photos/seed/gimnospermas/400/300',
    imageHint: 'pine cone branch tree',
    vascular: true,
    seeds: true,
    flowers: false,
    fruits: false,
    reproduction: 'Sementes',
    waterForReproduction: false,
    dominantPhase: 'Esporófito',
    habitat: 'Temperado/Frio',
  },
  {
    id: 'angiospermas',
    commonName: 'Angiospermas',
    scientificName: 'Angiospermae / Magnoliophyta',
    description: 'Grupo mais diverso, com flores e frutos protegendo as sementes. Dominam a maioria dos ecossistemas terrestres.',
    image: 'https://picsum.photos/seed/angiospermas/400/300',
    imageHint: 'colorful flowers garden field',
    vascular: true,
    seeds: true,
    flowers: true,
    fruits: true,
    reproduction: 'Sementes',
    waterForReproduction: false,
    dominantPhase: 'Esporófito',
    habitat: 'Diversos',
  },
];

const featuresMap: { [K in keyof Partial<PlantGroupData>]: { label: string; icon: React.ElementType } } = {
    vascular: { label: 'Tecido Vascular', icon: Network },
    seeds: { label: 'Sementes', icon: Package },
    flowers: { label: 'Flores', icon: Flower2 },
    fruits: { label: 'Frutos', icon: Apple },
    waterForReproduction: { label: 'Dependência de Água (Rep.)', icon: Droplets },
    reproduction: { label: 'Tipo de Reprodução', icon: Sprout },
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
            Explore os Grandes Grupos Vegetais
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Conheça as características únicas de Briófitas, Pteridófitas, Gimnospermas e Angiospermas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {plantGroupsData.map((group) => (
            <Card key={group.id} className="flex flex-col overflow-hidden shadow-lg border-border/50 hover:shadow-xl transition-all duration-300 ease-in-out hover:border-primary/50 hover:-translate-y-1">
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
                <p className="text-base text-foreground/90">{group.description}</p>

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
                 {/* Placeholder for Learn More button/link */}
                 <Button variant="outline" size="sm" className="w-full" disabled>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Saiba Mais (Em breve)
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <p className="text-center text-sm text-muted-foreground mt-8 max-w-3xl mx-auto">
             Cada grupo apresenta uma vasta diversidade interna. As características aqui resumem os traços gerais distintivos.
         </p>
      </div>
    </section>
  );
}
