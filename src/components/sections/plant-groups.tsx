
import Image from 'next/image';
import {
  Network, // For Vascular Tissue
  Package, // For Seeds
  Flower2, // For Flowers (using Flower2 as Flower is used elsewhere)
  Apple,   // For Fruits
  Droplets, // For Water Dependency
  Star,    // For Dominant Phase
  MapPin,  // For Habitat
  CheckCircle2,
  XCircle,
  Sprout,
  Info,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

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
    description: 'Pequenas plantas avasculares, pioneiras na colonização terrestre.',
    image: 'https://picsum.photos/seed/briofitas/300/200',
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
    description: 'Primeiras plantas vasculares, permitindo maior porte.',
    image: 'https://picsum.photos/seed/pteridofitas/300/200',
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
    description: 'Plantas vasculares com sementes "nuas" (sem frutos).',
    image: 'https://picsum.photos/seed/gimnospermas/300/200',
    imageHint: 'pine cone branch',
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
    description: 'Grupo mais diverso, com flores e frutos protegendo as sementes.',
    image: 'https://picsum.photos/seed/angiospermas/300/200',
    imageHint: 'colorful flowers garden',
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

const features = [
    { key: 'vascular' as keyof PlantGroupData, label: 'Tecido Vascular', icon: Network },
    { key: 'seeds' as keyof PlantGroupData, label: 'Sementes', icon: Package },
    { key: 'flowers' as keyof PlantGroupData, label: 'Flores', icon: Flower2 },
    { key: 'fruits' as keyof PlantGroupData, label: 'Frutos', icon: Apple },
    { key: 'waterForReproduction' as keyof PlantGroupData, label: 'Água para Reprodução', icon: Droplets },
    { key: 'dominantPhase' as keyof PlantGroupData, label: 'Fase Dominante', icon: Star },
    { key: 'habitat' as keyof PlantGroupData, label: 'Habitat Típico', icon: MapPin },
];

const renderValue = (group: PlantGroupData, featureKey: keyof PlantGroupData) => {
    const value = group[featureKey];
    if (typeof value === 'boolean') {
      return value ? (
        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 mx-auto" />
      ) : (
        <XCircle className="w-5 h-5 text-red-600 dark:text-red-500 mx-auto" />
      );
    }
    if (typeof value === 'string') {
       // Add badge for specific string values if needed
       if (featureKey === 'dominantPhase' || featureKey === 'habitat') {
           return <Badge variant="outline" className="text-xs">{value}</Badge>;
       }
       return value;
    }
    return '-';
};

export function PlantGroups() {
  return (
    <section id="plant-groups" className="py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            Comparativo dos Grupos Vegetais
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Veja as principais características que distinguem os grandes grupos de plantas.
          </p>
        </div>

        <Card className="overflow-hidden shadow-lg border-border/50">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table className="min-w-full divide-y divide-border">
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="w-[200px] px-4 py-3 text-left text-sm font-semibold text-muted-foreground sticky left-0 bg-muted/50 z-10">
                      Característica
                    </TableHead>
                    {plantGroupsData.map((group) => (
                      <TableHead
                        key={group.id}
                        className="min-w-[200px] px-4 py-3 text-center text-sm font-semibold text-primary"
                      >
                        {group.commonName}
                        <div className="text-xs font-normal text-muted-foreground italic">{group.scientificName}</div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-border bg-card">
                   {/* Image Row */}
                  <TableRow className="hover:bg-muted/30">
                    <TableCell className="px-4 py-3 font-medium text-foreground sticky left-0 bg-card group-hover:bg-muted/30 z-10">
                      <div className="flex items-center gap-2">
                        <Info className="w-4 h-4 text-muted-foreground" /> Imagem
                      </div>
                    </TableCell>
                    {plantGroupsData.map((group) => (
                      <TableCell key={group.id} className="px-4 py-3 text-center align-middle">
                        <div className="flex justify-center">
                            <Image
                              src={group.image}
                              alt={`Imagem de ${group.commonName}`}
                              width={150}
                              height={100}
                              className="rounded-md object-cover shadow-sm aspect-[3/2]"
                              data-ai-hint={group.imageHint}
                            />
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                    {/* Description Row */}
                   <TableRow className="hover:bg-muted/30 group">
                       <TableCell className="px-4 py-3 font-medium text-foreground sticky left-0 bg-card group-hover:bg-muted/30 z-10">
                           <div className="flex items-center gap-2">
                              <Info className="w-4 h-4 text-muted-foreground" /> Descrição
                           </div>
                       </TableCell>
                       {plantGroupsData.map((group) => (
                           <TableCell key={group.id} className="px-4 py-3 text-center text-xs text-foreground/90 align-middle">
                              {group.description}
                           </TableCell>
                       ))}
                   </TableRow>

                  {/* Feature Rows */}
                  {features.map((feature) => (
                    <TableRow key={feature.key} className="hover:bg-muted/30 group">
                      <TableCell className="px-4 py-3 font-medium text-foreground sticky left-0 bg-card group-hover:bg-muted/30 z-10">
                        <div className="flex items-center gap-2">
                          <feature.icon className="w-4 h-4 text-muted-foreground" />
                          {feature.label}
                        </div>
                      </TableCell>
                      {plantGroupsData.map((group) => (
                        <TableCell
                          key={group.id}
                          className="px-4 py-3 text-center align-middle"
                        >
                          {renderValue(group, feature.key)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
         <p className="text-center text-sm text-muted-foreground mt-6">
            Esta tabela simplifica as características gerais. Cada grupo possui grande diversidade interna.
         </p>
      </div>
    </section>
  );
}
