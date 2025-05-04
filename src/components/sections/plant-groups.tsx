
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, Microscope, Recycle, Sprout, MapPin, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type PlantGroup = {
  id: string;
  commonName: string;
  scientificName: string;
  structure: string[];
  reproduction: string;
  habitat: string;
  description: string;
  morphology: string;
  lifeCycle: string;
  ecologicalImportance: string;
  curiosities: string;
  image: string;
  imageHint: string;
};

const plantGroupsData: PlantGroup[] = [
  {
    id: 'briofitas',
    commonName: 'Briófitas',
    scientificName: 'Bryophyta sensu lato',
    structure: ['Cauloide', 'Filoide', 'Rizoide (sem raízes verdadeiras)'],
    reproduction: 'Esporos (alternância de gerações)',
    habitat: 'Ambientes úmidos e sombreados, rochas, troncos.',
    description:
      'Pequenas plantas avasculares, pioneiras na colonização terrestre. Incluem musgos, hepáticas e antóceros.',
    morphology:
      'Corpo simples (talo), sem vasos condutores (xilema/floema). Dependência da água para reprodução.',
    lifeCycle:
      'Fase gametofítica dominante (planta verde visível). Esporófito dependente do gametófito.',
    ecologicalImportance:
      'Retenção de umidade no solo, formação de substrato, bioindicadores de poluição.',
    curiosities:
      'Alguns musgos podem sobreviver a condições extremas de desidratação. Usados como material de embalagem.',
    image: 'https://picsum.photos/seed/briofitas/600/400',
    imageHint: 'moss close up',
  },
  {
    id: 'pteridofitas',
    commonName: 'Pteridófitas',
    scientificName: 'Pteridophyta / Monilophyta',
    structure: ['Raiz', 'Caule (rizoma)', 'Folhas (frondes)', 'Vasos condutores'],
    reproduction: 'Esporos (alternância de gerações)',
    habitat: 'Matas úmidas, locais sombreados, algumas epífitas.',
    description:
      'Primeiras plantas vasculares (com xilema e floema), permitindo maior porte. Incluem samambaias, avencas e cavalinhas.',
    morphology:
      'Presença de vasos condutores. Folhas geralmente grandes e complexas (megafilos).',
    lifeCycle:
      'Fase esporofítica dominante (planta visível). Gametófito pequeno e independente (protalo).',
    ecologicalImportance:
      'Formação de carvão mineral (florestas do Carbonífero), cobertura do solo, ornamentais.',
    curiosities:
      'As samambaias possuem folhas jovens enroladas chamadas "báculos". Algumas espécies são comestíveis (brotos).',
    image: 'https://picsum.photos/seed/pteridofitas/600/400',
    imageHint: 'fern leaves forest',
  },
  {
    id: 'gimnospermas',
    commonName: 'Gimnospermas',
    scientificName: 'Gymnospermae',
    structure: ['Raiz', 'Caule (tronco)', 'Folhas (agulhas/escamas)', 'Sementes nuas', 'Estróbilos'],
    reproduction: 'Sementes (sem frutos)',
    habitat: 'Regiões temperadas e frias, montanhas.',
    description:
      'Plantas vasculares com sementes "nuas" (não protegidas por fruto). Incluem pinheiros, araucárias, ciprestes e sequoias.',
    morphology:
      'Geralmente árvores de grande porte. Sementes formadas em estruturas chamadas estróbilos ou cones (pinhas).',
    lifeCycle:
      'Fase esporofítica dominante. Gametófitos reduzidos e dependentes do esporófito. Polinização pelo vento.',
    ecologicalImportance:
      'Produção de madeira, celulose, resinas. Formam grandes florestas (taiga). Fonte de alimento (pinhão).',
    curiosities:
      'Incluem as árvores mais altas (sequoias) e mais longevas do mundo. O Ginkgo biloba é considerado um fóssil vivo.',
    image: 'https://picsum.photos/seed/gimnospermas/600/400',
    imageHint: 'pine cone tree',
  },
  {
    id: 'angiospermas',
    commonName: 'Angiospermas',
    scientificName: 'Angiospermae / Magnoliophyta',
    structure: ['Raiz', 'Caule', 'Folha', 'Flor', 'Fruto', 'Semente protegida'],
    reproduction: 'Sementes (protegidas pelo fruto)',
    habitat: 'Todos os ambientes terrestres e aquáticos.',
    description:
      'Grupo mais diverso e dominante de plantas. Caracterizadas pela presença de flores e frutos.',
    morphology:
      'Grande variedade de formas e tamanhos. Flores atraem polinizadores. Frutos protegem e dispersam sementes.',
    lifeCycle:
      'Fase esporofítica dominante. Dupla fecundação. Grande coevolução com animais (polinizadores/dispersores).',
    ecologicalImportance:
      'Base da maioria das cadeias alimentares terrestres. Fonte de alimento, medicamentos, fibras, madeira, óleos.',
    curiosities:
      'Possuem a maior diversidade de estratégias reprodutivas. Incluem desde pequenas ervas até árvores gigantescas.',
    image: 'https://picsum.photos/seed/angiospermas/600/400',
    imageHint: 'colorful flowers field',
  },
];

export function PlantGroups() {
  return (
    <section id="plant-groups" className="py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-display text-primary">
            Explorando os Grupos Vegetais
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Conheça as características únicas de cada grande grupo de plantas que moldaram a vida na Terra.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto space-y-4">
          {plantGroupsData.map((group) => (
            <AccordionItem
              key={group.id}
              value={group.id}
              className={cn(
                  "border border-border rounded-lg shadow-sm overflow-hidden bg-card transition-all duration-300 ease-in-out",
                  "hover:shadow-md hover:border-accent/50" // Hover effect
              )}
            >
              <AccordionTrigger
                 className={cn(
                    "flex items-center justify-between w-full px-6 py-4 text-lg font-semibold transition-colors",
                    "hover:bg-muted/50", // Hover effect on trigger
                    "[&[data-state=open]]:bg-muted/50"
                 )}
              >
                <div className="flex items-center gap-3">
                   <Sprout className="w-6 h-6 text-primary"/>
                   <span>{group.commonName} ({group.scientificName})</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 space-y-6 bg-card text-card-foreground">
                 <div className="grid md:grid-cols-2 gap-6 items-start">
                    <div>
                        <p className="text-base mb-4">{group.description}</p>
                        <div className="space-y-2 mb-4">
                           <Badge variant="secondary" className="mr-2 mb-1">
                              <MapPin className="w-4 h-4 mr-1" /> Habitat: {group.habitat}
                           </Badge>
                           <Badge variant="secondary" className="mr-2 mb-1">
                              <Recycle className="w-4 h-4 mr-1" /> Reprodução: {group.reproduction}
                           </Badge>
                           <Badge variant="outline">Estruturas: {group.structure.join(', ')}</Badge>
                        </div>
                         {/* Mini Quiz Placeholder */}
                        <Card className="mt-4 bg-muted/30 transition-shadow hover:shadow-inner">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base font-medium flex items-center gap-2">
                               <HelpCircle className="w-5 h-5 text-accent"/> Mini Quiz Rápido
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-3">Qual a principal característica reprodutiva das {group.commonName.toLowerCase()}?</p>
                            <Button size="sm" variant="outline" className="transition-colors hover:bg-accent/10 hover:border-accent">Ver Resposta</Button>
                             {/* TODO: Implement quiz logic */}
                          </CardContent>
                        </Card>
                    </div>
                    <div className="relative aspect-video rounded-md overflow-hidden shadow-md transition-transform duration-300 ease-in-out hover:scale-[1.02]">
                         <Image
                          src={group.image}
                          alt={`Imagem representativa de ${group.commonName}`}
                          fill
                          style={{ objectFit: 'cover' }}
                          data-ai-hint={group.imageHint}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="transition-opacity duration-500 ease-in-out group-hover:opacity-90"
                        />
                    </div>
                 </div>

                 <Separator />

                 <div className="space-y-4">
                    <h4 className="font-semibold text-md flex items-center gap-2"><Microscope className="w-5 h-5 text-primary"/> Características Morfológicas</h4>
                    <p className="text-sm text-foreground/90">{group.morphology}</p>

                    <h4 className="font-semibold text-md flex items-center gap-2"><Recycle className="w-5 h-5 text-primary"/> Reprodução e Ciclo de Vida</h4>
                    <p className="text-sm text-foreground/90">{group.lifeCycle}</p>

                     <h4 className="font-semibold text-md flex items-center gap-2"><Sprout className="w-5 h-5 text-primary"/> Importância Ecológica</h4>
                    <p className="text-sm text-foreground/90">{group.ecologicalImportance}</p>

                    <h4 className="font-semibold text-md flex items-center gap-2"><Lightbulb className="w-5 h-5 text-accent"/> Curiosidades</h4>
                    <p className="text-sm text-foreground/90">{group.curiosities}</p>
                 </div>

                {/* Placeholder for "Saiba Mais" button/link */}
                 <div className="text-right mt-4">
                    <Button variant="link" className="text-accent transition-colors hover:text-accent/80">Saiba Mais sobre {group.commonName} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">→</span></Button>
                    {/* TODO: Link to detailed page or open modal */}
                 </div>

              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

