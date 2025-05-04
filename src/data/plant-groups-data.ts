
import type { PlantGroupData, LifeCycleStep } from '@/types/plant-group-types';
import {
    Box, Leaf, Droplets, GitCommitHorizontal, Recycle, Sprout, Trees, Flower, Combine, Dna, Package, CircleDot, Bot, Brain, Milestone, Waves, LandPlot, ArrowRight, ArrowDown, RefreshCw, TestTubeDiagonal, Sparkles, Scaling, Wind, Apple, Info, MapPin, Users, Lightbulb, HelpCircle, CheckCircle, XCircle, Loader2
} from 'lucide-react';

export const plantGroupsData: PlantGroupData[] = [
  // Briófitas
  {
    id: 'briofitas',
    commonName: 'Briófitas',
    scientificName: 'Bryophyta sensu lato (incluindo Bryophyta s.s., Marchantiophyta, Anthocerotophyta)',
    description: `Pequenas plantas **avasculares**, **pioneiras** na colonização terrestre. Incluem *musgos, hepáticas e antóceros*.`,
    image: 'https://i.ibb.co/1GHg2kQ7/image1-0.png',
    imageHint: 'moss close up rocks water',
    vascular: false,
    seeds: false,
    flowers: false,
    fruits: false,
    reproductionType: 'Esporos',
    waterForReproduction: true,
    dominantPhase: 'Gametófito',
    habitat: 'Úmido/Sombra',
    details: {
      introduction: `As briófitas (do grego *bryon*, musgo, e *phyton*, planta) são um grupo diversificado de plantas terrestres relativamente simples, consideradas as **pioneiras** na conquista do ambiente terrestre pelas plantas, um evento crucial que ocorreu há cerca de 470 milhões de anos, no período *Ordoviciano*. Elas representam uma __transição evolutiva fundamental__ da vida predominantemente aquática (algas verdes ancestrais) para a terrestre, embora ainda mantenham uma forte dependência da água, especialmente para a reprodução sexuada. Este grupo informal ('sensu lato') engloba três filos principais: Bryophyta (*musgos verdadeiros*), Marchantiophyta (*hepáticas*) e Anthocerotophyta (*antóceros*).

Caracterizam-se fundamentalmente pela **ausência de tecidos vasculares verdadeiros** (xilema e floema) lignificados, o que restringe seu tamanho – a maioria das espécies tem apenas alguns centímetros de altura. O transporte de água e nutrientes ocorre de forma mais lenta, principalmente por difusão, osmose e capilaridade. O ciclo de vida das briófitas é marcado pela **alternância de gerações heteromórfica**, com uma fase **gametofítica (haploide, n)** __dominante__, fotossintetizante e de vida livre, que constitui a planta verde que geralmente vemos. A fase **esporofítica (diploide, 2n)** é geralmente menor, efêmera e __nutricionalmente dependente__ (parcial ou totalmente) do gametófito.

Ecologicamente, as briófitas desempenham papéis vitais em muitos ecossistemas. São frequentemente as **primeiras colonizadoras** de substratos nus (rochas, solo exposto), iniciando a sucessão ecológica primária. Atuam como *esponjas* naturais, retendo grandes volumes de água, o que ajuda a regular o fluxo hídrico, prevenir a erosão e manter a umidade do microambiente. São também importantes na ciclagem de nutrientes e servem como __bioindicadoras__ da qualidade do ar e da água.`,
      anatomy: `A estrutura corporal das briófitas (o **gametófito**) é relativamente simples em comparação com as plantas vasculares, não possuindo raízes, caules e folhas verdadeiras (órgãos definidos pela presença de tecido vascular). Em vez disso, apresentam estruturas análogas:
- **Rizoides:** Filamentos uni ou multicelulares que ancoram a planta ao substrato (solo, rocha, tronco). Sua principal função é a __fixação__, tendo um papel secundário ou nulo na absorção de água e nutrientes, que ocorre majoritariamente pela superfície do corpo da planta.
- **Cauloide (nos musgos e hepáticas folhosas):** Eixo semelhante a um caule, que serve de suporte para as estruturas fotossintetizantes.
- **Filoides (nos musgos e hepáticas folhosas):** Estruturas laminares semelhantes a folhas, geralmente com apenas uma camada de células (exceto na nervura central, quando presente em alguns musgos). São os principais locais de fotossíntese.
- **Talo (nas hepáticas talosas e antóceros):** Corpo achatado e não diferenciado em cauloide e filoides, que se fixa ao substrato por rizoides.

A **ausência de tecido vascular lignificado** (xilema e floema) limita o transporte eficiente de água a longas distâncias e a sustentação mecânica, restringindo o tamanho das briófitas. Algumas espécies possuem células especializadas para condução – *hidroides* (água) e *leptoides* (açúcares) – análogas ao xilema e floema, mas que não constituem um verdadeiro sistema vascular. A __cutícula__ (camada cerosa protetora) é geralmente fina ou ausente, facilitando a absorção de água pela superfície, mas também tornando-as vulneráveis à desidratação.`,
      reproduction: `O ciclo de vida das briófitas é um exemplo clássico de **alternância de gerações heteromórfica** com __dominância gametofítica__. A reprodução depende da água para a fecundação e envolve as seguintes etapas:
1.  **Liberação de Esporos (n):** O esporófito maduro (2n), dependente do gametófito, possui uma cápsula onde ocorre a __meiose__, produzindo esporos haploides (n). Esses esporos são liberados e dispersos pelo vento.
2.  **Germinação e Protonema (n):** Sob condições favoráveis (umidade), o esporo germina formando um filamento verde e ramificado chamado **protonema** (nos musgos) ou uma estrutura mais simples (em hepáticas e antóceros).
3.  **Desenvolvimento do Gametófito (n):** O protonema desenvolve gemas que dão origem aos gametófitos adultos (a "planta" que vemos), que são haploides e fotossintetizantes. Esta é a __fase dominante__.
4.  **Produção de Gametas (n):** O gametófito maduro produz gametas em estruturas especializadas: **anterídios** (produzem gametas masculinos flagelados – *anterozoides*) e **arquegônios** (produzem o gameta feminino – *oosfera*). Podem estar na mesma planta (*monoico*) ou em plantas separadas (*dioico*).
5.  **Fecundação (Dependente de Água):** Na presença de água (chuva, orvalho), os anterozoides nadam até o arquegônio e um deles fecunda a oosfera.
6.  **Formação do Zigoto (2n):** A fecundação resulta na formação do zigoto diploide (2n) dentro do arquegônio.
7.  **Desenvolvimento do Esporófito (2n):** O zigoto se desenvolve por mitoses, formando o embrião e, posteriormente, o **esporófito** (2n), que consiste em pé (fixação e absorção no gametófito), haste e cápsula (esporângio). O esporófito __permanece ligado e dependente__ nutricionalmente do gametófito materno. A meiose na cápsula reinicia o ciclo.`,
      lifeCycleSteps: [
        { stepNumber: 1, icon: CircleDot, title: 'Esporo (n)', description: 'Liberação e dispersão.', color: 'text-amber-600'},
        { stepNumber: 2, icon: Sprout, title: 'Protonema (n)', description: 'Germinação do esporo.', color: 'text-lime-600'},
        { stepNumber: 3, icon: Leaf, title: 'Gametófito (n)', description: 'Fase dominante, produz gametas.', color: 'text-green-600'},
        { stepNumber: 4, icon: Droplets, title: 'Fecundação (Água)', description: 'Gameta ♂ nada até gameta ♀.', color: 'text-blue-500'},
        { stepNumber: 5, icon: Combine, title: 'Zigoto (2n)', description: 'Formado no arquegônio.', color: 'text-purple-600'},
        { stepNumber: 6, icon: GitCommitHorizontal, title: 'Esporófito (2n)', description: 'Cresce dependente do gametófito.', color: 'text-orange-600'},
        { stepNumber: 7, icon: Recycle, title: 'Meiose', description: 'Na cápsula, produz esporos.', color: 'text-teal-600'},
      ] as LifeCycleStep[],
      ecology: {
        distribution: `Briófitas são __cosmopolitas__, encontradas desde regiões polares até desertos e trópicos, mas sua maior diversidade e abundância ocorrem em **ambientes terrestres úmidos e sombreados**. São comuns em florestas temperadas e tropicais (no solo, sobre rochas – *rupícolas*, ou sobre troncos e folhas de outras plantas – *epífitas*), margens de rios e lagos, pântanos e áreas montanhosas com neblina frequente. Sua dependência da água para a fecundação e a estrutura delicada limitam sua presença em locais excessivamente secos ou com alta exposição solar, embora algumas espécies tenham desenvolvido notáveis adaptações à dessecação (**poiquiloidria** – capacidade de secar completamente e reidratar).`,
        ecologicalFunctions: [
          `**Pioneirismo e Sucessão Primária:** São frequentemente os __primeiros organismos fotossintetizantes__ a colonizar substratos inóspitos como rochas vulcânicas, dunas de areia e solo exposto após perturbações (incêndios, deslizamentos), iniciando o processo de formação do solo e facilitando o estabelecimento de outras plantas.`,
          `**Formação e Conservação do Solo:** Contribuem para o *intemperismo* (decomposição) de rochas através da liberação de ácidos fracos e acumulam matéria orgânica, formando as camadas iniciais do solo. Seus tapetes densos ajudam a estabilizar o solo e prevenir a erosão causada pela chuva e pelo vento.`,
          `**Regulação Hídrica:** Possuem __alta capacidade de absorver e reter água__ (especialmente os musgos *Sphagnum*), funcionando como esponjas que mitigam inundações, mantêm a umidade do solo em períodos secos e contribuem para a umidade atmosférica local.`,
          `**Ciclagem de Nutrientes:** Capturam nutrientes dissolvidos na água da chuva e na poeira atmosférica, incorporando-os ao ecossistema. A simbiose de antóceros com cianobactérias contribui para a fixação de nitrogênio atmosférico.`,
          `**Criação de Microhabitats:** Seus tapetes e tufos criam microambientes úmidos e protegidos do sol e do vento, que servem de habitat, refúgio e fonte de alimento para uma vasta gama de micro e macroinvertebrados (*tardígrados*, ácaros, colêmbolos, insetos, anelídeos) e outros microrganismos.`,
          `**Bioindicadores:** Muitas espécies são __sensíveis a poluentes__ atmosféricos (dióxido de enxofre, metais pesados, chuva ácida) e alterações na qualidade da água, sendo valiosos indicadores da saúde ambiental.`,
        ],
      },
      importance: `As briófitas, apesar de seu pequeno porte, possuem significativa importância ecológica e, em menor grau, econômica e cultural. Seu papel como **organismos pioneiros** e na **regulação hídrica e formação do solo** é fundamental para a manutenção de muitos ecossistemas.
Historicamente, o musgo do gênero *Sphagnum* (musgo-de-turfeira) teve grande importância. Suas propriedades altamente __absorventes__ (até 20x seu peso seco em água) e __anti-sépticas__ (devido ao pH ácido e compostos fenólicos) levaram ao seu uso como **material de curativo** em feridas, especialmente durante a Primeira Guerra Mundial. A **turfa**, formada pela decomposição parcial e compactação de *Sphagnum* em pântanos (turfeiras), é explorada como **combustível** em alguns países (Irlanda, Finlândia) e amplamente utilizada na **horticultura** como condicionador de solo e substrato para mudas, devido à sua capacidade de retenção de água e aeração (embora sua extração levante preocupações ambientais pela destruição de habitats e liberação de carbono).
Culturalmente, musgos são frequentemente usados em **arranjos florais (*ikebana*), presépios, terrários e modelismo** para criar paisagens em miniatura. Em algumas culturas, podem simbolizar humildade, paciência, resiliência e conexão com o antigo ou o natural. Seu estudo científico é crucial para entender a evolução das plantas terrestres e as adaptações à vida fora da água.`,
      curiosities: [
        `**Poiquiloidria:** Muitas briófitas podem sobreviver à __desidratação quase completa__, entrando em estado de dormência e retomando suas funções vitais rapidamente (em minutos ou horas) após a reidratação.`,
        `**Capacidade de Absorção:** Os musgos do gênero *Sphagnum* possuem células especializadas (*hialocistos*) que lhes permitem absorver e reter volumes de água que podem exceder __20 vezes__ o seu peso seco.`,
        `**Diversidade de Habitats:** Embora prefiram locais úmidos, existem briófitas adaptadas a desertos, fontes termais, rochas expostas ao sol e até mesmo ambientes antárticos.`,
        `**Simbiose com Cianobactérias:** Os antóceros formam uma simbiose única com cianobactérias do gênero *Nostoc*, que vivem em cavidades no talo e **fixam nitrogênio atmosférico**, beneficiando a planta.`,
        `**Gigantes em Miniatura:** A maior briófita conhecida é *Dawsonia superba*, um musgo da Australásia que pode formar tufos com mais de __50 cm__ de altura, um tamanho notável para uma planta avascular.`,
        `**Reprodução Explosiva:** Algumas hepáticas do gênero *Marchantia* possuem estruturas em forma de taça (*conceptáculos*) que contêm gemas; gotas de chuva que caem nessas taças podem dispersar as gemas por vários metros.`,
      ],
      quiz: [
        {
          question: `Qual é a fase __dominante__ e fotossintetizante no ciclo de vida das briófitas?`,
          options: ['Esporófito (2n)', 'Gametófito (n)', 'Protonema (n)', 'Zigoto (2n)'],
          correctAnswer: 'Gametófito (n)',
          explanation: `Nas briófitas, a planta verde que vemos é o **gametófito** (haploide), responsável pela fotossíntese e produção de gametas. O *esporófito* (diploide) é menor e dependente dele.`,
        },
        {
          question: `Qual estrutura é primariamente responsável pela **fixação** da briófita ao substrato, mas tem pouca função na absorção de água?`,
          options: ['Raiz verdadeira', 'Rizoide', 'Cauloide', 'Filoide'],
          correctAnswer: 'Rizoide',
          explanation: `__Rizoides__ são filamentos que ancoram a briófita, mas a absorção de água ocorre principalmente pela __superfície da planta__, diferentemente das *raízes verdadeiras* das plantas vasculares.`,
        },
        {
          question: `A reprodução sexuada das briófitas depende crucialmente de qual fator ambiental para que o gameta masculino alcance o feminino?`,
          options: ['Vento forte', 'Insetos polinizadores', `Presença de **água líquida**`, 'Luz solar direta'],
          correctAnswer: `Presença de **água líquida**`,
          explanation: `Os **anterozoides** (gametas masculinos) das briófitas são flagelados e precisam __nadar em uma película de água__ (chuva, orvalho) para chegar até a *oosfera* (gameta feminino) no *arquegônio*.`,
        },
      ],
    },
  },

  // Pteridófitas
  {
    id: 'pteridofitas',
    commonName: 'Pteridófitas',
    scientificName: 'Pteridophyta / Monilophyta (samambaias e cavalinhas) e Lycopodiophyta (licopódios)',
    description: `Primeiras plantas **vasculares**, permitindo maior porte. Incluem *samambaias, avencas, cavalinhas e licopódios*.`,
    image: 'https://i.ibb.co/jZgXWMDm/image1-0-1.png',
    imageHint: 'fern leaves forest floor sunlight',
    vascular: true,
    seeds: false,
    flowers: false,
    fruits: false,
    reproductionType: 'Esporos',
    waterForReproduction: true,
    dominantPhase: 'Esporófito',
    habitat: 'Úmido/Sombra',
    details: {
      introduction: `As pteridófitas (do grego *pteris*, feto/samambaia, e *phyton*, planta) representam um avanço evolutivo crucial na história das plantas terrestres: foram os primeiros grupos a desenvolver um **sistema vascular verdadeiro**, composto por xilema e floema __lignificados__. Essa inovação, surgida há cerca de 425 milhões de anos (*Siluriano*), revolucionou a vida vegetal, permitindo um transporte eficiente de água e nutrientes a longas distâncias e fornecendo sustentação mecânica. Isso possibilitou que as plantas atingissem tamanhos muito maiores que as briófitas e conquistassem uma variedade mais ampla de ambientes terrestres. O grupo das pteridófitas, em sentido amplo, inclui as conhecidas **samambaias (ou fetos)** e **cavalinhas** (*Filo Monilophyta*), além dos **licopódios** e **selaginelas** (*Filo Lycopodiophyta*).

Apesar do desenvolvimento vascular, as pteridófitas ainda compartilham uma característica ancestral com as briófitas: a __dependência da água para a fecundação__. Seus gametas masculinos (*anterozoides*) são flagelados e necessitam de um meio aquoso para nadar até o gameta feminino (*oosfera*). Contudo, diferentemente das briófitas, o ciclo de vida das pteridófitas é caracterizado pela __dominância da fase esporofítica (diploide, 2n)__. A planta vascular, com raízes, caule e folhas (a samambaia que vemos, por exemplo), é o esporófito. O **gametófito (haploide, n)**, chamado **protalo**, é geralmente pequeno, de vida livre (independente do esporófito), frequentemente fotossintetizante, mas de __curta duração__.

As pteridófitas tiveram seu apogeu durante o período **Carbonífero** (360-300 milhões de anos atrás), quando samambaias e licopódios arbóreos formavam vastas florestas pantanosas. Os restos fossilizados dessas florestas deram origem aos grandes depósitos de __carvão mineral__ explorados hoje. Atualmente, as pteridófitas continuam sendo um grupo diverso (cerca de 12.000 espécies), com importante papel ecológico, especialmente em florestas tropicais e temperadas úmidas.`,
      anatomy: `A característica anatômica definidora das pteridófitas é a presença de **tecidos vasculares** organizados em um sistema contínuo por toda a planta:
- **Xilema:** Conduz água e sais minerais das raízes para as partes aéreas. Contém **traqueídes** (células condutoras mais primitivas) e, crucialmente, suas paredes são reforçadas com **lignina**, um polímero complexo que confere rigidez e sustentação mecânica, permitindo o crescimento em altura.
- **Floema:** Conduz os açúcares produzidos na fotossíntese (*seiva elaborada*) das folhas para as outras partes da planta onde são necessários (raízes, caule, folhas jovens).

Essa organização vascular permite o desenvolvimento de **órgãos verdadeiros**:
- **Raízes:** Geralmente fibrosas, originadas do caule. São responsáveis pela absorção de água e nutrientes do solo e pela ancoragem da planta.
- **Caule:** Frequentemente subterrâneo e horizontal, chamado **rizoma**, do qual partem as raízes e as folhas. O rizoma também pode armazenar reservas nutritivas. Em algumas espécies (samambaias arbóreas, cavalinhas), o caule pode ser ereto.
- **Folhas:** São os principais órgãos fotossintetizantes. Nas samambaias (*Monilophyta*), as folhas são tipicamente grandes e complexas, chamadas **frondes**, e são consideradas **megafilos** (evolutivamente originadas de sistemas de ramos achatados e fundidos, com sistema vascular ramificado). As frondes frequentemente apresentam divisões (*pinas*, *pínulas*). As folhas jovens de muitas samambaias desenvolvem-se enroladas em uma estrutura característica chamada **báculo** ou *circinação vernal*. Nos licopódios (*Lycopodiophyta*), as folhas são geralmente pequenas, simples e com uma única nervura, chamadas **microfilos** (origem evolutiva diferente dos megafilos).

Na face inferior das frondes férteis das samambaias, ou em estruturas especializadas (*esporofilos*), localizam-se os **esporângios** (estruturas que produzem esporos), frequentemente agrupados em conjuntos chamados **soros**. A forma e disposição dos soros são importantes características taxonômicas.`,
      reproduction: `O ciclo de vida das pteridófitas é uma **alternância de gerações heteromórfica** com __dominância esporofítica__. A reprodução envolve as seguintes etapas:
1.  **Esporófito Adulto (2n):** A planta vascular (samambaia, cavalinha) é o esporófito diploide, a __fase dominante__. Em estruturas especializadas (geralmente folhas modificadas - *esporofilos*) ou na face inferior das frondes, localizam-se os **esporângios**.
2.  **Meiose e Formação de Esporos (n):** Dentro dos esporângios, células diploides sofrem __meiose__, produzindo **esporos haploides (n)**. A maioria das pteridófitas é *isosporada* (produz apenas um tipo de esporo), mas algumas (*Selaginella, Isoetes*) são *heterosporadas* (produzem micrósporos e megásporos).
3.  **Liberação e Dispersão dos Esporos:** Os esporângios se abrem (muitas vezes por um mecanismo chamado *anulus*) e liberam os esporos, que são dispersos pelo vento.
4.  **Germinação do Esporo e Desenvolvimento do Gametófito (n):** Sob condições favoráveis (umidade, luz), o esporo germina e se desenvolve no **gametófito**, chamado **protalo** (nas espécies isosporadas). O protalo é geralmente pequeno (milímetros a poucos centímetros), de vida livre, fotossintetizante (verde) e tem forma de coração ou irregular. Nas espécies heterosporadas, os micrósporos formam gametófitos masculinos e os megásporos formam gametófitos femininos, ambos muito reduzidos e desenvolvendo-se dentro da parede do esporo.
5.  **Produção de Gametas (n):** O protalo (ou os gametófitos micro e macroscópicos nas heterosporadas) produz gametas em gametângios: **anterídios** (produzem gametas masculinos flagelados – *anterozoides*) e **arquegônios** (produzem o gameta feminino – *oosfera*).
6.  **Fecundação (Dependente de Água):** Na presença de __água líquida__, os anterozoides nadam até o arquegônio e fecundam a oosfera.
7.  **Formação do Zigoto (2n):** A fecundação resulta na formação do zigoto diploide (2n) dentro do arquegônio, no protalo.
8.  **Desenvolvimento do Esporófito Jovem (2n):** O zigoto se desenvolve por mitoses, formando um embrião que cresce e se diferencia no **esporófito jovem**, inicialmente dependente do protalo, mas que logo desenvolve suas próprias raízes, caule e folhas, tornando-se independente. O protalo geralmente degenera. O esporófito jovem cresce e se torna a planta adulta, completando o ciclo.`,
       lifeCycleSteps: [
        { stepNumber: 1, icon: Trees, title: 'Esporófito (2n)', description: 'Planta vascular, dominante.', color: 'text-emerald-600'},
        { stepNumber: 2, icon: Recycle, title: 'Meiose', description: 'Nos esporângios, produz esporos.', color: 'text-teal-600'},
        { stepNumber: 3, icon: CircleDot, title: 'Esporo (n)', description: 'Dispersão e germinação.', color: 'text-amber-600'},
        { stepNumber: 4, icon: Leaf, title: 'Protalo (n)', description: 'Gametófito pequeno, vida livre.', color: 'text-green-600'},
        { stepNumber: 5, icon: Droplets, title: 'Fecundação (Água)', description: 'Gameta ♂ nada até gameta ♀.', color: 'text-blue-500'},
        { stepNumber: 6, icon: Combine, title: 'Zigoto (2n)', description: 'Formado no protalo.', color: 'text-purple-600'},
        { stepNumber: 7, icon: Sprout, title: 'Esporófito Jovem (2n)', description: 'Cresce independente.', color: 'text-lime-600'},
      ] as LifeCycleStep[],
      ecology: {
        distribution: `Pteridófitas são encontradas em uma ampla variedade de habitats globalmente, desde regiões árticas até tropicais, mas atingem sua maior diversidade e biomassa em **florestas tropicais e temperadas úmidas e sombreadas**. Muitas samambaias são componentes importantes do **sub-bosque** florestal. Um número significativo de espécies é **epífita** (crescem sobre troncos e galhos de árvores, sem parasitá-las) ou **rupícola** (crescem sobre rochas). Existem também espécies __aquáticas__ (flutuantes como *Salvinia* e *Azolla*, ou submersas como *Isoetes*) e algumas adaptadas a ambientes mais secos ou expostos, embora a dependência de água para a fecundação limite sua presença em desertos extremos.`,
        ecologicalFunctions: [
          `**Cobertura do Solo e Sub-bosque:** Em florestas, samambaias podem formar densas coberturas no solo ou estratos intermediários, influenciando a disponibilidade de luz, a umidade do solo e prevenindo a erosão.`,
          `**Habitat e Recurso Alimentar:** Suas frondes, rizomas e esporos servem como habitat, refúgio e fonte de alimento para diversos animais, incluindo insetos, aracnídeos, anfíbios, répteis e alguns mamíferos.`,
          `**Sucessão Ecológica:** Algumas espécies, como a samambaia *Pteridium aquilinum*, são __pioneiras agressivas__ em áreas perturbadas (clareiras, áreas queimadas), podendo dominar a vegetação inicial.`,
          `**Formação de Carvão (Histórico):** As extensas florestas de licopódios e samambaias arbóreas do período **Carbonífero** foram fundamentais na formação dos depósitos de __carvão mineral__, um importante registro do sequestro de carbono atmosférico no passado geológico.`,
          `**Fixação de Nitrogênio (Simbiontes):** Samambaias aquáticas do gênero *Azolla* mantêm uma __simbiose mutualística__ com cianobactérias fixadoras de nitrogênio (*Anabaena azollae*) em cavidades foliares. Essa associação é ecologicamente significativa, especialmente em ambientes aquáticos pobres em nitrogênio, e é utilizada como biofertilizante em plantações de arroz na Ásia.`,
        ],
      },
      importance: `As pteridófitas possuem importância ecológica, econômica e cultural. Ecologicamente, são componentes integrais da **biodiversidade**, especialmente em ecossistemas florestais úmidos, contribuindo para a estrutura e função desses ambientes.
Economicamente, a maior importância reside no uso de muitas espécies de **samambaias, avencas e licopódios como plantas ornamentais**, cultivadas em vasos, jardins e interiores devido à beleza e variedade de suas folhagens. Algumas espécies têm usos específicos:
- **Alimento:** Os brotos jovens enrolados (*báculos*) de algumas samambaias, como *Matteuccia struthiopteris* (*fiddleheads*), são consumidos como vegetais em certas regiões.
- **Usos Tradicionais:** Espécies de *Equisetum* (cavalinhas), ricas em sílica, foram usadas historicamente para polir metais e madeira ("canas-de-arear") e na medicina popular como diuréticos, remineralizantes ou para problemas renais (com cautela devido a potenciais toxicidades). Extratos de algumas samambaias também são investigados por propriedades medicinais.
- **Substrato (Histórico e Problemático):** O **xaxim**, substrato fibroso extraído do caule de samambaias arbóreas como *Dicksonia sellowiana*, foi intensamente explorado para jardinagem, levando essas espécies à __ameaça de extinção__. Seu uso é hoje proibido ou fortemente regulamentado no Brasil e outros países, sendo substituído por alternativas sustentáveis como fibra de coco.
Cientificamente, o estudo das pteridófitas é fundamental para compreender a **evolução das plantas vasculares**, as origens dos órgãos (raízes, folhas), os ciclos de vida e a transição para a reprodução por sementes.`,
      curiosities: [
        `**Idade das Samambaias:** O período **Carbonífero** (cerca de 360-300 milhões de anos atrás) é frequentemente chamado de "__Idade das Samambaias__" devido à dominância de pteridófitas arbóreas que formavam vastas florestas pantanosas.`,
        `**Megafilos vs. Microfilos:** As folhas grandes e complexas das samambaias (*frondes*) são **megafilos**, que evoluíram a partir de sistemas de ramos laterais. As folhas pequenas e simples dos licopódios são **microfilos**, com uma origem evolutiva distinta e mais simples (provavelmente de excrescências do caule que se vascularizaram).`,
        `**Recorde Cromossômico:** A samambaia *Ophioglossum reticulatum* detém o recorde de __maior número de cromossomos__ conhecido em um organismo vivo, com mais de **1260** cromossomos (em contraste com os 46 humanos).`,
        `**Diversidade de Soros:** A forma, tamanho, posição e proteção (presença ou ausência de uma membrana chamada *indúsio*) dos soros (agrupamentos de esporângios) são características importantes usadas na identificação de espécies de samambaias.`,
        `**Fósseis Vivos:** Grupos como *Equisetum* (cavalinhas) e *Psilotum* mudaram relativamente pouco em milhões de anos, sendo considerados "__fósseis vivos__".`,
        `**Samambaias Ressurreição:** Algumas espécies de *Selaginella* e samambaias (como *Pleopeltis polypodioides*) que vivem em ambientes secos podem desidratar completamente, parecendo mortas, e __ressuscitar__ rapidamente após a chuva.`,
      ],
      quiz: [
        {
          question: `Qual foi a principal **inovação evolutiva** que permitiu às pteridófitas crescerem mais e colonizarem mais ambientes que as briófitas?`,
          options: ['Produção de sementes', 'Presença de flores e frutos', `Desenvolvimento de __tecido vascular__ (xilema e floema) lignificado`, 'Fase gametofítica dominante'],
          correctAnswer: `Desenvolvimento de __tecido vascular__ (xilema e floema) lignificado`,
          explanation: `O **tecido vascular** permitiu transporte eficiente de água e sustentação mecânica, possibilitando maior porte e independência parcial do substrato úmido.`,
        },
        {
          question: `Como é chamado o *gametófito* (fase haploide) das samambaias, que é geralmente pequeno e de vida livre?`,
          options: ['Rizoma', 'Báculo', 'Protalo', 'Esporângio'],
          correctAnswer: 'Protalo',
          explanation: `O **protalo** é a estrutura haploide que se desenvolve a partir do esporo e produz os gametas (anterozoides e oosfera).`,
        },
        {
          question: `Os **soros**, frequentemente encontrados na face inferior das frondes de samambaias, são agrupamentos de quê?`,
          options: ['Gametas masculinos (anterozoides)', 'Sementes imaturas', `__Esporângios__ (que produzem esporos)`, 'Rizoides para fixação'],
          correctAnswer: `__Esporângios__ (que produzem esporos)`,
          explanation: `Os **esporângios** são as estruturas onde ocorre a meiose para formar os esporos haploides, e eles geralmente se agrupam formando os *soros*.`,
        },
      ],
    },
  },

  // Gimnospermas
  {
    id: 'gimnospermas',
    commonName: 'Gimnospermas',
    scientificName: 'Gymnospermae (incluindo Pinophyta, Cycadophyta, Ginkgophyta, Gnetophyta)',
    description: `Plantas vasculares com **sementes "nuas"** (não protegidas por fruto). Incluem *pinheiros, cicadáceas, ginkgo e gnetófitos*.`,
    image: 'https://i.ibb.co/whBVVKKd/image1-0-2.png',
    imageHint: 'pine cone branch needles snow',
    vascular: true,
    seeds: true,
    flowers: false,
    fruits: false,
    reproductionType: 'Sementes',
    waterForReproduction: false, // For fertilization
    dominantPhase: 'Esporófito',
    habitat: 'Temperado/Frio/Seco',
    details: {
      introduction: `As gimnospermas (do grego *gymnos*, nu, e *sperma*, semente) representam um grupo de plantas vasculares que marcou outra grande transição evolutiva: a __conquista definitiva do ambiente terrestre__ através da __invenção da semente__. Surgidas há aproximadamente 360 milhões de anos (final do *Devoniano*), elas desenvolveram a **semente** como uma unidade de dispersão e proteção para o embrião, e o **grão de pólen** como veículo para o gameta masculino, eliminando a necessidade de água líquida para a fecundação. O termo "__semente nua__" refere-se ao fato de que seus óvulos, e consequentemente as sementes que deles se originam, não são envolvidos por um ovário protetor (que nas angiospermas se desenvolve no fruto). As sementes ficam expostas sobre estruturas como as escamas dos *estróbilos* (cones ou pinhas).

Este grupo antigo e diversificado inclui quatro filos principais existentes: **Pinophyta (coníferas)**, de longe o maior e mais conhecido (*pinheiros, abetos, sequoias, ciprestes, araucárias*); **Cycadophyta (cicadáceas)**, plantas com aparência de palmeiras ou samambaias arbóreas, mais comuns em regiões tropicais e subtropicais; **Ginkgophyta**, representado hoje por uma única espécie, *Ginkgo biloba*; e **Gnetophyta**, um grupo enigmático com três gêneros distintos (*Gnetum*, *Ephedra*, *Welwitschia*) que possuem algumas características convergentes com as angiospermas. As gimnospermas foram as plantas terrestres __dominantes__ durante a Era Mesozoica (a "__Idade dos Répteis__" ou "__Idade das Gimnospermas__").

O ciclo de vida das gimnospermas é fortemente **dominado pela fase esporofítica (diploide, 2n)**, que corresponde à árvore ou arbusto lenhoso que vemos. O **gametófito (haploide, n)** é muito reduzido e depende nutricionalmente do esporófito. A novidade evolutiva chave é a __heterosporia__: os esporos se desenvolvem em dois tipos de gametófitos (masculinos e femininos) que são protegidos dentro de estruturas especializadas do esporófito (**grãos de pólen** e **óvulos**).`,
      anatomy: `As gimnospermas exibem uma organização do corpo vegetal bem definida, com **órgãos verdadeiros** e **sistema vascular desenvolvido**:
- **Raízes:** Sistemas radiculares extensos e ramificados que ancoram a planta e absorvem água e nutrientes do solo. Muitas coníferas estabelecem associações **micorrízicas** (simbiose com fungos) que aumentam a eficiência da absorção, especialmente em solos pobres.
- **Caule:** Lenhoso, com crescimento secundário (formação de *lenho* e *casca*) a partir do **câmbio vascular**, o que permite o crescimento em diâmetro e a formação de árvores de grande porte. O lenho das coníferas é relativamente simples em estrutura, consistindo principalmente de **traqueídes** (células alongadas que conduzem água e fornecem sustentação).
- **Folhas:** Variadas em forma e adaptação:
* **Coníferas:** Predominantemente em forma de agulha ou escama, com adaptações para reduzir a perda de água (cutícula espessa, estômatos embutidos) – importantes em ambientes frios e secos.
* **Cycadáceas:** Grandes folhas compostas pinadas (semelhantes às de samambaias ou palmeiras).
* **Ginkgo:** Folhas decíduas em forma de leque, com nervuras dicotômicas.
* **Gnetófitas:** Variedade de formas foliares, incluindo as folhas coriáceas e alongadas de *Ephedra*, as folhas largas de *Gnetum* e as duas únicas folhas basais e persistentes de *Welwitschia mirabilis*.

A **estrutura reprodutiva** mais característica das gimnospermas são os **estróbilos** (cones ou pinhas):
- **Estróbilos masculinos:** Geralmente menores e mais efêmeros, produzem os **grãos de pólen** em microsporângios.
- **Estróbilos femininos:** Mais complexos e duradouros, contêm os **óvulos** (estruturas que contêm o megasporângio, onde se desenvolve o gametófito feminino e a oosfera) sobre as escamas ovulíferas.`,
      reproduction: `A reprodução das gimnospermas é caracterizada pela __independência da água para a fecundação__ e pela formação da semente. O ciclo é __esporofítico-dominante__ com __heterosporia__:
1.  **Esporófito Adulto (2n):** A árvore ou arbusto diploide (__fase dominante__) produz **estróbilos** masculinos e femininos.
2.  **Formação de Esporos (Meiose):**
    *   Nos estróbilos masculinos, células nos microsporângios sofrem __meiose__ para formar **micrósporos (n)**.
    *   Nos estróbilos femininos, uma célula no megasporângio (dentro do óvulo) sofre __meiose__ para formar **megásporos (n)** (geralmente apenas um sobrevive).
3.  **Desenvolvimento dos Gametófitos (n):**
    *   O micrósporo se desenvolve no **grão de pólen**, que é o gametófito masculino imaturo, contendo poucas células.
    *   O megásporo se desenvolve dentro do óvulo no **gametófito feminino** (pluricelular), que contém um ou mais arquegônios, cada um com uma *oosfera* (gameta feminino). O gametófito feminino também acumula reservas nutritivas (**endosperma primário**, haploide).
4.  **Polinização:** O grão de pólen é liberado e transportado (geralmente pelo __vento__ - anemofilia, ou em cicadáceas, por insetos) até o óvulo no estróbilo feminino.
5.  **Germinação do Grão de Pólen e Tubo Polínico:** Após a polinização, o grão de pólen germina, formando o **tubo polínico**. Este tubo cresce através do tecido do óvulo em direção ao arquegônio, um processo que pode levar meses ou até mais de um ano. O tubo polínico transporta os **gametas masculinos** (formados pela divisão de uma célula geradora no grão de pólen).
6.  **Fecundação:** O tubo polínico alcança a oosfera e libera os gametas masculinos. Um gameta masculino se funde com a oosfera, formando o **zigoto (2n)**. __Não há dupla fecundação__ como nas angiospermas.
7.  **Formação da Semente:** O zigoto se desenvolve no **embrião (2n)** dentro do óvulo. O gametófito feminino serve como tecido nutritivo (*endosperma primário*, n), e o tegumento do óvulo se desenvolve na **casca da semente**. A estrutura completa (embrião, reservas, casca) é a **semente**, que está "nua" sobre a escama do estróbilo.
8.  **Dispersão e Germinação:** A semente é liberada do estróbilo maduro e dispersa (vento, animais). Sob condições favoráveis, a semente germina, e o embrião cresce, formando um novo esporófito.`,
       lifeCycleSteps: [
        { stepNumber: 1, icon: Trees, title: 'Esporófito (2n)', description: 'Árvore/arbusto dominante.', color: 'text-emerald-600'},
        { stepNumber: 2, icon: Box, title: 'Estróbilos', description: 'Produzem esporos ♂ e ♀.', color: 'text-amber-700'},
        { stepNumber: 3, icon: Recycle, title: 'Meiose', description: 'Forma micro/megásporos (n).', color: 'text-teal-600'},
        { stepNumber: 4, icon: Bot, title: 'Gametófitos (n)', description: 'Grão de pólen e óvulo.', color: 'text-cyan-600'},
        { stepNumber: 5, icon: Wind, title: 'Polinização', description: 'Pólen chega ao óvulo.', color: 'text-gray-500'},
        { stepNumber: 6, icon: TestTubeDiagonal, title: 'Tubo Polínico', description: 'Leva gameta ♂ ao ♀.', color: 'text-indigo-500'},
        { stepNumber: 7, icon: Combine, title: 'Fecundação', description: 'Forma zigoto (2n).', color: 'text-purple-600'},
        { stepNumber: 8, icon: Package, title: 'Semente (nua)', description: 'Embrião + reservas + casca.', color: 'text-yellow-700'},
        { stepNumber: 9, icon: Sprout, title: 'Germinação', description: 'Novo esporófito cresce.', color: 'text-lime-600'},
      ] as LifeCycleStep[],
      ecology: {
        distribution: `Gimnospermas têm distribuição global, mas são particularmente dominantes e características de **climas temperados e frios do Hemisfério Norte**, onde formam extensas florestas boreais (*taiga*) e florestas montanas (*pinheiros, abetos, lariços, espruces*). Muitas coníferas são __extremamente adaptadas__ a invernos rigorosos, neve, ventos fortes e solos pobres ou ácidos. Outros grupos têm distribuições mais restritas: cicadáceas são principalmente tropicais e subtropicais; *Ginkgo* é nativo da China mas cultivado mundialmente; *Gnetum* é tropical; *Ephedra* ocorre em regiões áridas e semi-áridas de ambos os hemisférios; e *Welwitschia* é endêmica do deserto do Namibe, na África Austral.`,
        ecologicalFunctions: [
          `**Estrutura de Ecossistemas:** São as __árvores dominantes__ em vastos biomas, como a taiga, definindo a estrutura do habitat e influenciando o microclima e a disponibilidade de recursos para outras espécies.`,
          `**Produção Primária e Sequestro de Carbono:** Como grandes árvores longevas, são importantes produtores primários e **armazenam grandes quantidades de carbono** em sua biomassa lenhosa, desempenhando um papel significativo no ciclo global de carbono.`,
          `**Controle da Erosão:** Sistemas radiculares extensos ajudam a estabilizar o solo e prevenir a erosão em áreas montanhosas e encostas.`,
          `**Recursos para a Fauna:** Sementes (pinhões), cones e folhas servem de alimento e abrigo para diversas espécies de aves, mamíferos e insetos.`,
          `**Interações com Fungos e Outros Micro-organismos:** Associações micorrízicas são cruciais para a nutrição de muitas coníferas, e algumas espécies estabelecem simbioses com bactérias fixadoras de nitrogênio.`,
        ],
      },
      importance: `As gimnospermas possuem grande importância ecológica, econômica e cultural.
Ecologicamente, dominam vastos biomas terrestres, influenciando o clima, o ciclo da água e a disponibilidade de nutrientes. Desempenham um papel fundamental no **sequestro de carbono** atmosférico.
Economicamente, as coníferas são a principal fonte de **madeira** para construção, papel e outros produtos florestais. Os pinhões (sementes de algumas espécies de *Pinus* e *Araucaria*) são importantes alimentos em algumas regiões. A resina de pinho é utilizada na produção de terebintina e outros produtos químicos. Algumas gimnospermas são cultivadas como plantas ornamentais.
Culturalmente, as gimnospermas, especialmente os pinheiros, possuem diversos simbolismos em diferentes culturas, representando longevidade, resistência, sabedoria e imortalidade. O *Ginkgo biloba* é reverenciado na cultura oriental e utilizado na medicina tradicional. As coníferas são frequentemente utilizadas como árvores de Natal, simbolizando a celebração e a esperança.
Cientificamente, as gimnospermas são importantes para o estudo da **evolução das plantas terrestres**, a adaptação a ambientes secos e frios e a biologia da semente.`,
      curiosities: [
        `**Longevidade:** Muitas gimnospermas estão entre as árvores mais __antigas__ do planeta. O pinheiro-de-bristlecone (*Pinus longaeva*) pode viver por mais de 5.000 anos.`,
        `**Gigantes e Altas:** A sequoia-gigante (*Sequoiadendron giganteum*) é a __maior árvore em volume__, enquanto a sequoia-costeira (*Sequoia sempervirens*) é a __mais alta__.`,
        `**Adaptações a Incêndios:** Algumas coníferas desenvolveram adaptações para sobreviver e se reproduzir após incêndios florestais, como casca espessa e cones serotinosos (que liberam as sementes apenas após o calor do fogo).`,
        `**Veneno e Remédio:** O teixo (*Taxus baccata*) produz um alcaloide tóxico (taxina), mas dele é extraído o taxol, utilizado no tratamento de câncer.`,
        `**Fósseis Vivos:** O *Ginkgo biloba* é considerado um "__fóssil vivo__", pois mudou muito pouco nos últimos 200 milhões de anos.`,
        `**Sementes Viajantes:** As sementes de algumas coníferas possuem asas que facilitam a dispersão pelo vento a longas distâncias.`,
      ],
      quiz: [
        {
          question: `Qual característica reprodutiva distingue as gimnospermas das pteridófitas?`,
          options: ['Dependência da água para a fecundação', 'Presença de tecidos vasculares', `Produção de **sementes**`, 'Alternância de gerações'],
          correctAnswer: `Produção de **sementes**`,
          explanation: `As gimnospermas são **espermatófitas**, ou seja, produzem sementes, enquanto as pteridófitas são **esporófitas**, ou seja, reproduzem-se por esporos.`,
        },
        {
          question: `O que são os **estróbilos** (cones) encontrados nas gimnospermas?`,
          options: ['Folhas modificadas para fotossíntese', 'Raízes aéreas para absorção de água', `Estruturas reprodutivas que contêm os __esporângios__`, 'Gametófitos independentes'],
          correctAnswer: `Estruturas reprodutivas que contêm os __esporângios__`,
          explanation: `Os **estróbilos** são cones que abrigam os __esporângios__ (estruturas produtoras de esporos) e os __óvulos__, relacionados à reprodução sexuada.`,
        },
        {
          question: `O termo "__semente nua__" nas gimnospermas se refere a quê?`,
          options: ['Ausência de endosperma na semente', `Semente **não protegida** por um fruto`, 'Semente dispersa pela água', 'Ausência de embrião na semente'],
          correctAnswer: `Semente **não protegida** por um fruto`,
          explanation: `As gimnospermas possuem sementes que __não são envolvidas por um ovário (fruto)__, diferentemente das angiospermas. A semente fica exposta nas escamas do estróbilo.`,
        },
      ],
    },
  },

  // Angiospermas
     {
    id: 'angiospermas',
    commonName: 'Angiospermas',
    scientificName: 'Angiospermae / Magnoliophyta',
    description: `Plantas vasculares com **flores e frutos** (protegendo a semente). O grupo de plantas mais diverso.`,
    image: 'https://i.ibb.co/Wvjp4fLp/image1-0-3.png',
    imageHint: 'colorful wildflowers meadow spring',
    vascular: true,
    seeds: true,
    flowers: true,
    fruits: true,
    reproductionType: 'Sementes',
    waterForReproduction: false,
    dominantPhase: 'Esporófito',
    habitat: 'Todos',
     details: {
      introduction: `As angiospermas (do grego *angios*, vaso/invólucro, e *sperma*, semente), também conhecidas como plantas com flores ou **magnoliófitas**, constituem o grupo de plantas terrestres __mais diverso e abundante__ do planeta. Surgidas no início do período **Cretáceo** (há cerca de 140 milhões de anos), elas dominaram rapidamente a maioria dos ecossistemas terrestres, exibindo uma notável variedade de formas, tamanhos, ciclos de vida e adaptações. As duas características que definem as angiospermas e explicam seu sucesso evolutivo são a presença de **flores** e **frutos**.

A **flor** é uma estrutura complexa especializada na reprodução sexuada, que atrai polinizadores (insetos, aves, mamíferos, vento, água) e promove a fecundação eficiente. O **fruto** é o ovário maduro e desenvolvido, que protege a semente em desenvolvimento e auxilia na sua dispersão (por animais, vento, água). As angiospermas são cruciais para a vida na Terra, fornecendo a base da cadeia alimentar para muitos animais, incluindo os seres humanos. São fontes de alimentos, medicamentos, fibras, madeira e outros produtos essenciais.

O ciclo de vida das angiospermas é dominado pela fase **esporofítica (diploide, 2n)**. O __gametófito (haploide, n)__ é muito reduzido e depende nutricionalmente do esporófito. Assim como nas gimnospermas, as angiospermas apresentam __heterosporia__: micrósporos se desenvolvem em grãos de pólen (gametófitos masculinos) e megásporos se desenvolvem em sacos embrionários (gametófitos femininos) dentro dos óvulos. A **dupla fecundação** é um evento único nas angiospermas.`,
      anatomy: `As angiospermas apresentam uma grande diversidade de estruturas vegetativas e reprodutivas, mas compartilham algumas características anatômicas fundamentais:
- **Raízes:** Sistemas radiculares variados, desde raízes pivotantes profundas até sistemas fasciculados fibrosos. Podem apresentar adaptações para armazenamento de reservas (raízes tuberosas), fixação (raízes grampiformes) ou respiração (pneumatóforos).
- **Caule:** Variados em forma, tamanho e estrutura. Podem ser herbáceos (flexíveis e não lenhosos) ou lenhosos (rígidos e com crescimento secundário). O **crescimento secundário**, a partir do __câmbio vascular__, permite o aumento em diâmetro e a formação de árvores de grande porte. O xilema das angiospermas é mais complexo, contendo, além de traqueídes, os **elementos de vaso**, que são mais eficientes na condução de água.
- **Folhas:** Apresentam uma enorme diversidade de formas, tamanhos, texturas e padrões de nervação. A morfologia foliar é altamente influenciada pelo ambiente.
- **Flor:** A estrutura reprodutiva característica. Tipicamente, uma flor completa consiste em quatro verticilos de folhas modificadas (*antófilos*), inseridos em um receptáculo:
* **Cálice:** Formado pelas **sépalas**, geralmente verdes, que protegem o botão floral.
* **Corola:** Formada pelas **pétalas**, frequentemente coloridas e vistosas, para __atração de polinizadores__.
* **Androceu:** Conjunto dos **estames**, os órgãos masculinos. Cada estame geralmente consiste em um filete e uma antera, onde o **pólen** é produzido.
* **Gineceu:** Conjunto dos **carpelos**, os órgãos femininos. Pode consistir em um ou mais carpelos, livres ou fundidos, formando o **pistilo**. Cada pistilo geralmente tem três partes: **estigma** (superfície receptiva ao pólen), **estilete** (conecta o estigma ao ovário) e **ovário** (parte basal que contém os **óvulos**).

Após a fecundação, o ovário se desenvolve no **fruto**, e os óvulos se desenvolvem nas **sementes**. A __semente__ contém o embrião (2n) e um tecido nutritivo, o **endosperma secundário (3n)**, resultante da dupla fecundação.`,
      reproduction: `O ciclo de vida das angiospermas é caracterizado pela __dominância do esporófito__, __heterosporia__, __polinização__, __fecundação dupla__ e formação de __sementes protegidas por frutos__:
1.  **Esporófito Adulto (2n):** A planta com flor (herbácea ou lenhosa) é o esporófito diploide, a __fase dominante__.
2.  **Formação de Esporos (Meiose na Flor):**
    *   Nas **anteras** (parte dos estames), células diploides sofrem __meiose__ para formar **micrósporos (n)**.
    *   Dentro dos **óvulos** (no ovário), uma célula diploide sofre __meiose__ para formar **megásporos (n)** (geralmente apenas um sobrevive).
3.  **Desenvolvimento dos Gametófitos (n):**
    *   O micrósporo se desenvolve no **grão de pólen**, o gametófito masculino, que contém duas células: a célula do tubo e a célula geradora.
    *   O megásporo se desenvolve dentro do óvulo no **saco embrionário**, o gametófito feminino, que tipicamente contém sete células e oito núcleos, incluindo a *oosfera* (gameta feminino) e os dois *núcleos polares*.
4.  **Polinização:** O grão de pólen é transferido da antera para o **estigma** do carpelo. A polinização pode ser feita por diversos agentes: animais (__zoofilia__, como insetos, aves, morcegos), vento (__anemofilia__) ou água (__hidrofilia__).
5.  **Germinação do Grão de Pólen e Tubo Polínico:** O pólen germina no estigma, e a célula do tubo forma o **tubo polínico**, que cresce através do estilete até o óvulo. A célula geradora se divide formando __dois gametas masculinos__.
6.  **Dupla Fecundação:** O tubo polínico penetra no saco embrionário e libera os dois gametas masculinos:
    *   Um gameta masculino fecunda a *oosfera*, formando o **zigoto (2n)**.
    *   O outro gameta masculino se funde com os *núcleos polares*, formando a célula-mãe do **endosperma (3n)**. Este evento é __exclusivo das angiospermas__.
7.  **Formação da Semente e do Fruto:**
    *   O zigoto (2n) se desenvolve no **embrião (2n)**.
    *   A célula-mãe do endosperma (3n) se multiplica formando o **endosperma secundário (3n)**, um tecido nutritivo para o embrião (em algumas espécies, as reservas são transferidas para os cotilédones).
    *   O óvulo inteiro se transforma na **semente**, contendo o embrião, o endosperma (ou cotilédones com reservas) e a casca (derivada dos tegumentos do óvulo).
    *   O **ovário** da flor se desenvolve no **fruto**, que __envolve a(s) semente(s)__. Outras partes da flor podem participar da formação do fruto (*pseudofruto*).
8.  **Dispersão e Germinação:** O fruto maduro auxilia na __dispersão__ das sementes por diversos mecanismos (animais que comem o fruto, vento que carrega frutos alados, água, etc.). Sob condições favoráveis, a semente germina e o embrião cresce, formando um novo esporófito.`,
       lifeCycleSteps: [
        { stepNumber: 1, icon: Trees, title: 'Esporófito (2n)', description: 'Planta dominante, com flor.', color: 'text-emerald-600'},
        { stepNumber: 2, icon: Flower, title: 'Flor', description: 'Produz pólen (♂) e óvulo (♀).', color: 'text-pink-500'},
        { stepNumber: 3, icon: Recycle, title: 'Meiose', description: 'Forma micro/megásporos (n).', color: 'text-teal-600'},
        { stepNumber: 4, icon: Bot, title: 'Gametófitos (n)', description: 'Grão de pólen e saco embrionário.', color: 'text-cyan-600'},
        { stepNumber: 5, icon: Wind, title: 'Polinização', description: 'Pólen chega ao estigma.', color: 'text-gray-500'},
        { stepNumber: 6, icon: TestTubeDiagonal, title: 'Tubo Polínico', description: 'Cresce até o óvulo.', color: 'text-indigo-500'},
        { stepNumber: 7, icon: Sparkles, title: 'Dupla Fecundação', description: 'Forma zigoto (2n) e endosperma (3n).', color: 'text-yellow-500'},
        { stepNumber: 8, icon: Package, title: 'Semente', description: 'Embrião + endosperma + casca.', color: 'text-yellow-700'},
        { stepNumber: 9, icon: Apple, title: 'Fruto', description: 'Ovário maduro dispersa semente.', color: 'text-red-600'},
        { stepNumber: 10, icon: Sprout, title: 'Germinação', description: 'Nova planta cresce.', color: 'text-lime-600'},
      ] as LifeCycleStep[],
      ecology: {
        distribution: `As angiospermas são encontradas em praticamente __todos os habitats terrestres__, desde desertos áridos até florestas tropicais úmidas, desde as regiões polares até o equador, e também em ambientes aquáticos (água doce e salgada). Sua grande diversidade e capacidade de adaptação permitiram que colonizassem uma variedade incrível de nichos ecológicos.`,
        ecologicalFunctions: [
          `**Base das Cadeias Alimentares:** Servem como a principal fonte de alimento para uma vasta gama de herbívoros, onívoros e detritívoros, sustentando a vida em muitos ecossistemas.`,
          `**Produção de Oxigênio:** Através da fotossíntese, liberam oxigênio na atmosfera, essencial para a respiração da maioria dos organismos.`,
          `**Ciclagem de Nutrientes:** Participam ativamente na ciclagem de nutrientes, absorvendo elementos do solo e incorporando-os em sua biomassa, que é posteriormente decomposta e devolvida ao ambiente.`,
          `**Formação e Estabilização do Solo:** Sistemas radiculares ajudam a prevenir a erosão e a estabilizar o solo, enquanto a matéria orgânica proveniente das plantas contribui para a fertilidade do solo.`,
          `**Regulação do Clima:** Influenciam o clima local e regional através da transpiração (liberação de água na atmosfera) e do sombreamento.`,
          `**Hábitat e Refúgio:** Fornecem abrigo e locais de reprodução para inúmeras espécies de animais, desde insetos até grandes mamíferos.`,
          `**Polinização e Dispersão:** Estabelecem relações mutualísticas com diversos animais para a polinização e a dispersão de sementes, mantendo a diversidade e a resiliência dos ecossistemas.`,
        ],
      },
      importance: `As angiospermas são de extrema importância ecológica, econômica e cultural.
Ecologicamente, são a base da **biodiversidade** e dos serviços ecossistêmicos em quase todos os ambientes terrestres e aquáticos.
Economicamente, fornecem a maior parte dos **alimentos** consumidos pela humanidade (cereais, frutas, legumes, verduras, óleos, especiarias), além de **medicamentos**, **fibras** (algodão, linho), **madeira** e **combustíveis** (biocombustíveis).
Culturalmente, as angiospermas estão presentes em diversas manifestações artísticas, religiosas e sociais, com simbolismos associados à beleza, fertilidade, cura, proteção e renovação.
Cientificamente, são importantes para o estudo da **evolução vegetal**, a **genética**, a **ecologia** e a **biotecnologia**.`,
      curiosities: [
        `**Maior Flor:** A flor da *Rafflesia arnoldii* pode atingir mais de __1 metro de diâmetro__ e pesar até 11 kg.`,
        `**Menor Flor:** As flores de *Wolffia globosa* medem cerca de __0,5 mm__.`,
        `**Maior Inflorescência:** A inflorescência da *Amorphophallus titanum* pode atingir mais de __3 metros de altura__.`,
        `**Sementes Mais Leves:** As sementes de orquídeas são extremamente pequenas e leves, dispersas pelo vento como poeira.`,
        `**Sementes Mais Pesadas:** O coco-do-mar (*Lodoicea maldivica*) produz a __maior semente do mundo__, que pode pesar até 25 kg.`,
        `**Plantas Carnívoras:** Algumas angiospermas desenvolveram mecanismos para capturar e digerir insetos e outros pequenos animais, obtendo nutrientes em solos pobres.`,
        `**Plantas sem Clorofila:** Algumas angiospermas são parasitas ou mico-heterotróficas (obtêm nutrientes de fungos) e perderam a capacidade de fazer fotossíntese.`,
      ],
      quiz: [
        {
          question: `Qual é a estrutura reprodutiva __característica__ das angiospermas?`,
          options: ['Estóbilo', 'Soro', 'Flor', 'Cone'],
          correctAnswer: 'Flor',
          explanation: `As **flores** são estruturas complexas especializadas na reprodução sexuada, que atraem polinizadores e promovem a fecundação.`,
        },
        {
          question: `Qual processo é __exclusivo__ das angiospermas e resulta na formação do embrião e do endosperma?`,
          options: ['Polinização cruzada', 'Fecundação simples', 'Fecundação dupla', 'Dispersão por animais'],
          correctAnswer: 'Fecundação dupla',
          explanation: `Na **fecundação dupla**, um espermatozoide fecunda a oosfera (formando o zigoto) e outro se funde aos núcleos polares (formando o endosperma, tipicamente 3n).`,
        },
        {
          question: `Qual é a função do **fruto** nas angiospermas?`,
          options: ['Atrair polinizadores', 'Realizar a fotossíntese', `Proteger e auxiliar na __dispersão__ da semente`, 'Absorver água do solo'],
          correctAnswer: `Proteger e auxiliar na __dispersão__ da semente`,
          explanation: `O **fruto** protege a semente em desenvolvimento e facilita sua dispersão por diversos agentes (animais, vento, água).`,
        },
      ],
    },
  },
];

