import type { PlantGroupData } from '@/types/plant-group-types';

export const plantGroupsData: PlantGroupData[] = [
  // Briófitas
  {
    id: 'briofitas',
    commonName: 'Briófitas',
    scientificName: 'Bryophyta sensu lato (incluindo Bryophyta s.s., Marchantiophyta, Anthocerotophyta)',
    description: 'Pequenas plantas avasculares, pioneiras na colonização terrestre. Incluem musgos, hepáticas e antóceros.',
    image: 'https://picsum.photos/seed/briofitas/400/300',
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
      introduction: `As briófitas (do grego *bryon*, musgo, e *phyton*, planta) são um grupo diversificado de plantas terrestres relativamente simples, consideradas as pioneiras na conquista do ambiente terrestre pelas plantas, um evento crucial que ocorreu há cerca de 470 milhões de anos, no período Ordoviciano. Elas representam uma transição evolutiva fundamental da vida predominantemente aquática (algas verdes ancestrais) para a terrestre, embora ainda mantenham uma forte dependência da água, especialmente para a reprodução sexuada. Este grupo informal ('sensu lato') engloba três filos principais: Bryophyta (musgos verdadeiros), Marchantiophyta (hepáticas) e Anthocerotophyta (antóceros).

Caracterizam-se fundamentalmente pela ausência de tecidos vasculares verdadeiros (xilema e floema) lignificados, o que restringe seu tamanho – a maioria das espécies tem apenas alguns centímetros de altura. O transporte de água e nutrientes ocorre de forma mais lenta, principalmente por difusão, osmose e capilaridade. O ciclo de vida das briófitas é marcado pela **alternância de gerações heteromórfica**, com uma fase **gametofítica (haploide, n)** dominante, fotossintetizante e de vida livre, que constitui a planta verde que geralmente vemos. A fase **esporofítica (diploide, 2n)** é geralmente menor, efêmera e nutricionalmente dependente (parcial ou totalmente) do gametófito.

Ecologicamente, as briófitas desempenham papéis vitais em muitos ecossistemas. São frequentemente as primeiras colonizadoras de substratos nus (rochas, solo exposto), iniciando a sucessão ecológica primária. Atuam como "esponjas" naturais, retendo grandes volumes de água, o que ajuda a regular o fluxo hídrico, prevenir a erosão e manter a umidade do microambiente. São também importantes na ciclagem de nutrientes e servem como bioindicadoras da qualidade do ar e da água.`,
      anatomy: `A estrutura corporal das briófitas (o gametófito) é relativamente simples em comparação com as plantas vasculares, não possuindo raízes, caules e folhas verdadeiras (órgãos definidos pela presença de tecido vascular). Em vez disso, apresentam estruturas análogas:
- **Rizoides:** Filamentos uni ou multicelulares que ancoram a planta ao substrato (solo, rocha, tronco). Sua principal função é a fixação, tendo um papel secundário ou nulo na absorção de água e nutrientes, que ocorre majoritariamente pela superfície do corpo da planta.
- **Cauloide (nos musgos e hepáticas folhosas):** Eixo semelhante a um caule, que serve de suporte para as estruturas fotossintetizantes.
- **Filoides (nos musgos e hepáticas folhosas):** Estruturas laminares semelhantes a folhas, geralmente com apenas uma camada de células (exceto na nervura central, quando presente em alguns musgos). São os principais locais de fotossíntese.
- **Talo (nas hepáticas talosas e antóceros):** Corpo achatado e não diferenciado em cauloide e filoides, que se fixa ao substrato por rizoides.

A ausência de tecido vascular lignificado (xilema e floema) limita o transporte eficiente de água a longas distâncias e a sustentação mecânica, restringindo o tamanho das briófitas. Algumas espécies possuem células especializadas para condução – hidroides (água) e leptoides (açúcares) – análogas ao xilema e floema, mas que não constituem um verdadeiro sistema vascular. A cutícula (camada cerosa protetora) é geralmente fina ou ausente, facilitando a absorção de água pela superfície, mas também tornando-as vulneráveis à desidratação.`,
      reproduction: `O ciclo de vida das briófitas é um exemplo clássico de **alternância de gerações heteromórfica com dominância gametofítica**.
1.  **Gametófito (n):** É a planta verde visível e duradoura. Produz gametas em estruturas multicelulares chamadas gametângios:
    *   **Anterídios:** Produzem numerosos **anterozoides** (gametas masculinos) biflagelados e móveis.
    *   **Arquegônios:** Estruturas em forma de garrafa, cada uma contendo uma única **oosfera** (gameta feminino) imóvel na base.
2.  **Fecundação (Oogamia):** Este processo é **dependente da água**. Os anterozoides liberados nadam em uma película de água (chuva, orvalho) até o arquegônio, atraídos quimicamente. Um anterozoide fecunda a oosfera.
3.  **Zigoto (2n):** A célula diploide resultante da fecundação.
4.  **Desenvolvimento do Esporófito (2n):** O zigoto se desenvolve *dentro* do arquegônio, formando o esporófito. O esporófito permanece **ligado e dependente nutricionalmente do gametófito** ao longo de sua vida. Um esporófito típico de musgo consiste em:
    *   **Pé:** Estrutura basal que absorve nutrientes do gametófito.
    *   **Haste (Seta):** Estrutura alongada que eleva a cápsula.
    *   **Cápsula (Esporângio):** Estrutura terminal onde ocorre a meiose.
5.  **Meiose e Produção de Esporos (n):** Dentro da cápsula, células diploides sofrem meiose para produzir numerosos **esporos** haploides.
6.  **Dispersão dos Esporos:** A cápsula madura geralmente se abre por mecanismos específicos (como o peristômio nos musgos), liberando os esporos, que são dispersos principalmente pelo vento.
7.  **Germinação do Esporo:** Em condições favoráveis de umidade e luz, o esporo germina formando um **protonema** – uma estrutura filamentosa (nos musgos) ou talosa (em algumas hepáticas) inicial.
8.  **Formação do Novo Gametófito:** O protonema desenvolve gemas que crescem e originam novos gametófitos adultos, fechando o ciclo.

As briófitas também se reproduzem assexuadamente por **fragmentação** (pedaços do gametófito originam novas plantas) ou através de estruturas especializadas como **propágulos** ou **gemas** (pequenos agrupamentos de células que se desprendem e formam novas plantas).`,
      ecology: {
        distribution: 'Briófitas são cosmopolitas, encontradas desde regiões polares até desertos e trópicos, mas sua maior diversidade e abundância ocorrem em **ambientes terrestres úmidos e sombreados**. São comuns em florestas temperadas e tropicais (no solo, sobre rochas – rupícolas, ou sobre troncos e folhas de outras plantas – epífitas), margens de rios e lagos, pântanos e áreas montanhosas com neblina frequente. Sua dependência da água para a fecundação e a estrutura delicada limitam sua presença em locais excessivamente secos ou com alta exposição solar, embora algumas espécies tenham desenvolvido notáveis adaptações à dessecação (poiquiloidria – capacidade de secar completamente e reidratar).',
        ecologicalFunctions: [
          '**Pioneirismo e Sucessão Primária:** São frequentemente os primeiros organismos fotossintetizantes a colonizar substratos inóspitos como rochas vulcânicas, dunas de areia e solo exposto após perturbações (incêndios, deslizamentos), iniciando o processo de formação do solo e facilitando o estabelecimento de outras plantas.',
          '**Formação e Conservação do Solo:** Contribuem para o intemperismo (decomposição) de rochas através da liberação de ácidos fracos e acumulam matéria orgânica, formando as camadas iniciais do solo. Seus tapetes densos ajudam a estabilizar o solo e prevenir a erosão causada pela chuva e pelo vento.',
          '**Regulação Hídrica:** Possuem alta capacidade de absorver e reter água (especialmente os musgos *Sphagnum*), funcionando como esponjas que mitigam inundações, mantêm a umidade do solo em períodos secos e contribuem para a umidade atmosférica local.',
          '**Ciclagem de Nutrientes:** Capturam nutrientes dissolvidos na água da chuva e na poeira atmosférica, incorporando-os ao ecossistema. A simbiose de antóceros com cianobactérias contribui para a fixação de nitrogênio atmosférico.',
          '**Criação de Microhabitats:** Seus tapetes e tufos criam microambientes úmidos e protegidos do sol e do vento, que servem de habitat, refúgio e fonte de alimento para uma vasta gama de micro e macroinvertebrados (tardígrados, ácaros, colêmbolos, insetos, anelídeos) e outros microrganismos.',
          '**Bioindicadores:** Muitas espécies são sensíveis a poluentes atmosféricos (dióxido de enxofre, metais pesados, chuva ácida) e alterações na qualidade da água, sendo valiosos indicadores da saúde ambiental.',
        ],
      },
      importance: `As briófitas, apesar de seu pequeno porte, possuem significativa importância ecológica e, em menor grau, econômica e cultural. Seu papel como **organismos pioneiros** e na **regulação hídrica e formação do solo** é fundamental para a manutenção de muitos ecossistemas.
Historicamente, o musgo do gênero *Sphagnum* (musgo-de-turfeira) teve grande importância. Suas propriedades altamente absorventes (até 20x seu peso seco em água) e anti-sépticas (devido ao pH ácido e compostos fenólicos) levaram ao seu uso como **material de curativo** em feridas, especialmente durante a Primeira Guerra Mundial. A **turfa**, formada pela decomposição parcial e compactação de *Sphagnum* em pântanos (turfeiras), é explorada como **combustível** em alguns países (Irlanda, Finlândia) e amplamente utilizada na **horticultura** como condicionador de solo e substrato para mudas, devido à sua capacidade de retenção de água e aeração (embora sua extração levante preocupações ambientais pela destruição de habitats e liberação de carbono).
Culturalmente, musgos são frequentemente usados em **arranjos florais (ikebana), presépios, terrários e modelismo** para criar paisagens em miniatura. Em algumas culturas, podem simbolizar humildade, paciência, resiliência e conexão com o antigo ou o natural. Seu estudo científico é crucial para entender a evolução das plantas terrestres e as adaptações à vida fora da água.`,
      curiosities: [
        '**Poiquiloidria:** Muitas briófitas podem sobreviver à desidratação quase completa, entrando em estado de dormência e retomando suas funções vitais rapidamente (em minutos ou horas) após a reidratação.',
        '**Capacidade de Absorção:** Os musgos do gênero *Sphagnum* possuem células especializadas (hialocistos) que lhes permitem absorver e reter volumes de água que podem exceder 20 vezes o seu peso seco.',
        '**Diversidade de Habitats:** Embora prefiram locais úmidos, existem briófitas adaptadas a desertos, fontes termais, rochas expostas ao sol e até mesmo ambientes antárticos.',
        '**Simbiose com Cianobactérias:** Os antóceros formam uma simbiose única com cianobactérias do gênero *Nostoc*, que vivem em cavidades no talo e fixam nitrogênio atmosférico, beneficiando a planta.',
        '**Gigantes em Miniatura:** A maior briófita conhecida é *Dawsonia superba*, um musgo da Australásia que pode formar tufos com mais de 50 cm de altura, um tamanho notável para uma planta avascular.',
        '**Reprodução Explosiva:** Algumas hepáticas do gênero *Marchantia* possuem estruturas em forma de taça (conceptáculos) que contêm gemas; gotas de chuva que caem nessas taças podem dispersar as gemas por vários metros.',
      ],
      quiz: [
        {
          question: 'Qual é a fase dominante e fotossintetizante no ciclo de vida das briófitas?',
          options: ['Esporófito (2n)', 'Gametófito (n)', 'Protonema (n)', 'Zigoto (2n)'],
          correctAnswer: 'Gametófito (n)',
          explanation: 'Nas briófitas, a planta verde que vemos é o gametófito (haploide), responsável pela fotossíntese e produção de gametas. O esporófito (diploide) é menor e dependente dele.',
        },
        {
          question: 'Qual estrutura é primariamente responsável pela fixação da briófita ao substrato, mas tem pouca função na absorção de água?',
          options: ['Raiz verdadeira', 'Rizoide', 'Cauloide', 'Filoide'],
          correctAnswer: 'Rizoide',
          explanation: 'Rizoides são filamentos que ancoram a briófita, mas a absorção de água ocorre principalmente pela superfície da planta, diferentemente das raízes verdadeiras das plantas vasculares.',
        },
        {
          question: 'A reprodução sexuada das briófitas depende crucialmente de qual fator ambiental para que o gameta masculino alcance o feminino?',
          options: ['Vento forte', 'Insetos polinizadores', 'Presença de água líquida', 'Luz solar direta'],
          correctAnswer: 'Presença de água líquida',
          explanation: 'Os anterozoides (gametas masculinos) das briófitas são flagelados e precisam nadar em uma película de água (chuva, orvalho) para chegar até a oosfera (gameta feminino) no arquegônio.',
        },
      ],
    },
  },

  // Pteridófitas
  {
    id: 'pteridofitas',
    commonName: 'Pteridófitas',
    scientificName: 'Pteridophyta / Monilophyta (samambaias e cavalinhas) e Lycopodiophyta (licopódios)',
    description: 'Primeiras plantas vasculares, permitindo maior porte. Incluem samambaias, avencas, cavalinhas e licopódios.',
    image: 'https://picsum.photos/seed/pteridofitas/400/300',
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
      introduction: `As pteridófitas (do grego *pteris*, feto/samambaia, e *phyton*, planta) representam um avanço evolutivo crucial na história das plantas terrestres: foram os primeiros grupos a desenvolver um **sistema vascular verdadeiro**, composto por xilema e floema lignificados. Essa inovação, surgida há cerca de 425 milhões de anos (Siluriano), revolucionou a vida vegetal, permitindo um transporte eficiente de água e nutrientes a longas distâncias e fornecendo sustentação mecânica. Isso possibilitou que as plantas atingissem tamanhos muito maiores que as briófitas e conquistassem uma variedade mais ampla de ambientes terrestres. O grupo das pteridófitas, em sentido amplo, inclui as conhecidas **samambaias (ou fetos)** e **cavalinhas** (Filo Monilophyta), além dos **licopódios** e **selaginelas** (Filo Lycopodiophyta).

Apesar do desenvolvimento vascular, as pteridófitas ainda compartilham uma característica ancestral com as briófitas: a **dependência da água para a fecundação**. Seus gametas masculinos (anterozoides) são flagelados e necessitam de um meio aquoso para nadar até o gameta feminino (oosfera). Contudo, diferentemente das briófitas, o ciclo de vida das pteridófitas é caracterizado pela **dominância da fase esporofítica (diploide, 2n)**. A planta vascular, com raízes, caule e folhas (a samambaia que vemos, por exemplo), é o esporófito. O **gametófito (haploide, n)**, chamado **protalo**, é geralmente pequeno, de vida livre (independente do esporófito), frequentemente fotossintetizante, mas de curta duração.

As pteridófitas tiveram seu apogeu durante o período Carbonífero (360-300 milhões de anos atrás), quando samambaias e licopódios arbóreos formavam vastas florestas pantanosas. Os restos fossilizados dessas florestas deram origem aos grandes depósitos de carvão mineral explorados hoje. Atualmente, as pteridófitas continuam sendo um grupo diverso (cerca de 12.000 espécies), com importante papel ecológico, especialmente em florestas tropicais e temperadas úmidas.`,
      anatomy: `A característica anatômica definidora das pteridófitas é a presença de **tecidos vasculares** organizados em um sistema contínuo por toda a planta:
- **Xilema:** Conduz água e sais minerais das raízes para as partes aéreas. Contém **traqueídes** (células condutoras mais primitivas) e, crucialmente, suas paredes são reforçadas com **lignina**, um polímero complexo que confere rigidez e sustentação mecânica, permitindo o crescimento em altura.
- **Floema:** Conduz os açúcares produzidos na fotossíntese (seiva elaborada) das folhas para as outras partes da planta onde são necessários (raízes, caule, folhas jovens).

Essa organização vascular permite o desenvolvimento de **órgãos verdadeiros**:
- **Raízes:** Geralmente fibrosas, originadas do caule. São responsáveis pela absorção de água e nutrientes do solo e pela ancoragem da planta.
- **Caule:** Frequentemente subterrâneo e horizontal, chamado **rizoma**, do qual partem as raízes e as folhas. O rizoma também pode armazenar reservas nutritivas. Em algumas espécies (samambaias arbóreas, cavalinhas), o caule pode ser ereto.
- **Folhas:** São os principais órgãos fotossintetizantes. Nas samambaias (Monilophyta), as folhas são tipicamente grandes e complexas, chamadas **frondes**, e são consideradas **megafilos** (evolutivamente originadas de sistemas de ramos achatados e fundidos, com sistema vascular ramificado). As frondes frequentemente apresentam divisões (pinas, pínulas). As folhas jovens de muitas samambaias desenvolvem-se enroladas em uma estrutura característica chamada **báculo** ou **circinação vernal**. Nos licopódios (Lycopodiophyta), as folhas são geralmente pequenas, simples e com uma única nervura, chamadas **microfilos** (origem evolutiva diferente dos megafilos).

Na face inferior das frondes férteis das samambaias, ou em estruturas especializadas (esporofilos), localizam-se os **esporângios** (estruturas que produzem esporos), frequentemente agrupados em conjuntos chamados **soros**. A forma e disposição dos soros são importantes características taxonômicas.`,
      reproduction: `O ciclo de vida das pteridófitas é uma **alternância de gerações heteromórfica com dominância esporofítica**.
1.  **Esporófito (2n):** É a planta vascular visível (samambaia, cavalinha, licopódio), duradoura e fotossintetizante. Produz esporos por meiose.
2.  **Produção de Esporos (n):** A meiose ocorre dentro dos **esporângios**. Os esporângios estão localizados:
    *   Nos **soros** na face inferior das frondes (maioria das samambaias).
    *   Em **estróbilos** (cones) nas cavalinhas e licopódios.
    *   A maioria das pteridófitas é **isosporada**: produz um único tipo de esporo que origina um gametófito bissexuado (com anterídios e arquegônios).
    *   Algumas (como *Selaginella* e *Isoetes*, e samambaias aquáticas) são **heterosporadas**: produzem **micrósporos** (originam gametófitos masculinos) e **megásporos** (originam gametófitos femininos). A heterosporia é um passo evolutivo importante em direção à semente.
3.  **Dispersão e Germinação dos Esporos:** Os esporos são liberados e dispersos (geralmente pelo vento). Ao encontrar condições favoráveis (umidade, luz adequada), germinam.
4.  **Desenvolvimento do Gametófito (Protalo) (n):** O esporo germinado desenvolve-se no **protalo**. Nos grupos isosporados, o protalo é geralmente pequeno (milímetros a poucos centímetros), em forma de coração, verde (fotossintetizante) e de vida livre, fixando-se ao substrato por rizoides. Nos heterosporados, os gametófitos são muito reduzidos e desenvolvem-se dentro da parede do esporo.
5.  **Produção de Gametas:** O protalo (nos isosporados) ou os gametófitos separados (nos heterosporados) produzem gametas em gametângios:
    *   **Anterídios:** Produzem **anterozoides** flagelados e móveis.
    *   **Arquegônios:** Produzem uma **oosfera** imóvel.
6.  **Fecundação (Oogamia):** Assim como nas briófitas, a fecundação é **dependente da água**. Os anterozoides nadam até o arquegônio para fecundar a oosfera.
7.  **Formação do Zigoto (2n) e Esporófito Jovem:** O zigoto se desenvolve, ainda ligado ao protalo, formando um **esporófito jovem**. Inicialmente, o esporófito depende do gametófito para nutrição, mas logo desenvolve suas próprias raízes e folhas, tornando-se independente. O protalo geralmente degenera após o estabelecimento do esporófito.
8.  **Desenvolvimento do Esporófito Maduro:** O esporófito jovem cresce e torna-se a planta vascular dominante, completando o ciclo.

A **reprodução assexuada (vegetativa)** também é comum, principalmente através da fragmentação e crescimento do rizoma, ou pela formação de brotos nas folhas ou raízes em algumas espécies.`,
      ecology: {
        distribution: 'Pteridófitas são encontradas em uma ampla variedade de habitats globalmente, desde regiões árticas até tropicais, mas atingem sua maior diversidade e biomassa em **florestas tropicais e temperadas úmidas e sombreadas**. Muitas samambaias são componentes importantes do **sub-bosque** florestal. Um número significativo de espécies é **epífita** (crescem sobre troncos e galhos de árvores, sem parasitá-las) ou **rupícola** (crescem sobre rochas). Existem também espécies **aquáticas** (flutuantes como *Salvinia* e *Azolla*, ou submersas como *Isoetes*) e algumas adaptadas a ambientes mais secos ou expostos, embora a dependência de água para a fecundação limite sua presença em desertos extremos.',
        ecologicalFunctions: [
          '**Cobertura do Solo e Sub-bosque:** Em florestas, samambaias podem formar densas coberturas no solo ou estratos intermediários, influenciando a disponibilidade de luz, a umidade do solo e prevenindo a erosão.',
          '**Habitat e Recurso Alimentar:** Suas frondes, rizomas e esporos servem como habitat, refúgio e fonte de alimento para diversos animais, incluindo insetos, aracnídeos, anfíbios, répteis e alguns mamíferos.',
          '**Sucessão Ecológica:** Algumas espécies, como a samambaia *Pteridium aquilinum*, são pioneiras agressivas em áreas perturbadas (clareiras, áreas queimadas), podendo dominar a vegetação inicial.',
          '**Formação de Carvão (Histórico):** As extensas florestas de licopódios e samambaias arbóreas do período Carbonífero foram fundamentais na formação dos depósitos de carvão mineral, um importante registro do sequestro de carbono atmosférico no passado geológico.',
          '**Fixação de Nitrogênio (Simbiontes):** Samambaias aquáticas do gênero *Azolla* mantêm uma simbiose mutualística com cianobactérias fixadoras de nitrogênio (*Anabaena azollae*) em cavidades foliares. Essa associação é ecologicamente significativa, especialmente em ambientes aquáticos pobres em nitrogênio, e é utilizada como biofertilizante em plantações de arroz na Ásia.',
        ],
      },
      importance: `As pteridófitas possuem importância ecológica, econômica e cultural. Ecologicamente, são componentes integrais da **biodiversidade**, especialmente em ecossistemas florestais úmidos, contribuindo para a estrutura e função desses ambientes.
Economicamente, a maior importância reside no uso de muitas espécies de **samambaias, avencas e licopódios como plantas ornamentais**, cultivadas em vasos, jardins e interiores devido à beleza e variedade de suas folhagens. Algumas espécies têm usos específicos:
- **Alimento:** Os brotos jovens enrolados (báculos) de algumas samambaias, como *Matteuccia struthiopteris* (fiddleheads), são consumidos como vegetais em certas regiões.
- **Usos Tradicionais:** Espécies de *Equisetum* (cavalinhas), ricas em sílica, foram usadas historicamente para polir metais e madeira ("canas-de-arear") e na medicina popular como diuréticos, remineralizantes ou para problemas renais (com cautela devido a potenciais toxicidades). Extratos de algumas samambaias também são investigados por propriedades medicinais.
- **Substrato (Histórico e Problemático):** O **xaxim**, substrato fibroso extraído do caule de samambaias arbóreas como *Dicksonia sellowiana*, foi intensamente explorado para jardinagem, levando essas espécies à ameaça de extinção. Seu uso é hoje proibido ou fortemente regulamentado no Brasil e outros países, sendo substituído por alternativas sustentáveis como fibra de coco.
Cientificamente, o estudo das pteridófitas é fundamental para compreender a **evolução das plantas vasculares**, as origens dos órgãos (raízes, folhas), os ciclos de vida e a transição para a reprodução por sementes.`,
      curiosities: [
        '**Idade das Samambaias:** O período Carbonífero (cerca de 360-300 milhões de anos atrás) é frequentemente chamado de "Idade das Samambaias" devido à dominância de pteridófitas arbóreas que formavam vastas florestas pantanosas.',
        '**Megafilos vs. Microfilos:** As folhas grandes e complexas das samambaias (frondes) são **megafilos**, que evoluíram a partir de sistemas de ramos laterais. As folhas pequenas e simples dos licopódios são **microfilos**, com uma origem evolutiva distinta e mais simples (provavelmente de excrescências do caule que se vascularizaram).',
        '**Recorde Cromossômico:** A samambaia *Ophioglossum reticulatum* detém o recorde de maior número de cromossomos conhecido em um organismo vivo, com mais de 1260 cromossomos (em contraste com os 46 humanos).',
        '**Diversidade de Soros:** A forma, tamanho, posição e proteção (presença ou ausência de uma membrana chamada indúsio) dos soros (agrupamentos de esporângios) são características importantes usadas na identificação de espécies de samambaias.',
        '**Fósseis Vivos:** Grupos como *Equisetum* (cavalinhas) e *Psilotum* mudaram relativamente pouco em milhões de anos, sendo considerados "fósseis vivos".',
        '**Samambaias Ressurreição:** Algumas espécies de *Selaginella* e samambaias (como *Pleopeltis polypodioides*) que vivem em ambientes secos podem desidratar completamente, parecendo mortas, e "ressuscitar" rapidamente após a chuva.',
      ],
      quiz: [
        {
          question: 'Qual foi a principal inovação evolutiva que permitiu às pteridófitas crescerem mais e colonizarem mais ambientes que as briófitas?',
          options: ['Produção de sementes', 'Presença de flores e frutos', 'Desenvolvimento de tecido vascular (xilema e floema) lignificado', 'Fase gametofítica dominante'],
          correctAnswer: 'Desenvolvimento de tecido vascular (xilema e floema) lignificado',
          explanation: 'O tecido vascular permitiu transporte eficiente de água e sustentação mecânica, possibilitando maior porte e independência parcial do substrato úmido.',
        },
        {
          question: 'Como é chamado o gametófito (fase haploide) das samambaias, que é geralmente pequeno e de vida livre?',
          options: ['Rizoma', 'Báculo', 'Protalo', 'Esporângio'],
          correctAnswer: 'Protalo',
          explanation: 'O protalo é a estrutura haploide que se desenvolve a partir do esporo e produz os gametas (anterozoides e oosfera).',
        },
        {
          question: 'Os soros, frequentemente encontrados na face inferior das frondes de samambaias, são agrupamentos de quê?',
          options: ['Gametas masculinos (anterozoides)', 'Sementes imaturas', 'Esporângios (que produzem esporos)', 'Rizoides para fixação'],
          correctAnswer: 'Esporângios (que produzem esporos)',
          explanation: 'Os esporângios são as estruturas onde ocorre a meiose para formar os esporos haploides, e eles geralmente se agrupam formando os soros.',
        },
      ],
    },
  },

  // Gimnospermas
  {
    id: 'gimnospermas',
    commonName: 'Gimnospermas',
    scientificName: 'Gymnospermae (incluindo Pinophyta, Cycadophyta, Ginkgophyta, Gnetophyta)',
    description: 'Plantas vasculares com sementes "nuas" (não protegidas por fruto). Incluem pinheiros, cicadáceas, ginkgo e gnetófitos.',
    image: 'https://picsum.photos/seed/gimnospermas/400/300',
    imageHint: 'pine cone branch needles snow',
    vascular: true,
    seeds: true,
    flowers: false,
    fruits: false,
    reproductionType: 'Sementes',
    waterForReproduction: false, // For fertilization, though pollen might need specific conditions
    dominantPhase: 'Esporófito',
    habitat: 'Temperado/Frio/Seco',
    details: {
      introduction: `As gimnospermas (do grego *gymnos*, nu, e *sperma*, semente) representam um grupo de plantas vasculares que marcou outra grande transição evolutiva: a **conquista definitiva do ambiente terrestre através da invenção da semente**. Surgidas há aproximadamente 360 milhões de anos (final do Devoniano), elas desenvolveram a semente como uma unidade de dispersão e proteção para o embrião, e o grão de pólen como veículo para o gameta masculino, eliminando a necessidade de água líquida para a fecundação. O termo "semente nua" refere-se ao fato de que seus óvulos, e consequentemente as sementes que deles se originam, não são envolvidos por um ovário protetor (que nas angiospermas se desenvolve no fruto). As sementes ficam expostas sobre estruturas como as escamas dos estróbilos (cones ou pinhas).

Este grupo antigo e diversificado inclui quatro filos principais existentes: **Pinophyta (coníferas)**, de longe o maior e mais conhecido (pinheiros, abetos, sequoias, ciprestes, araucárias); **Cycadophyta (cicadáceas)**, plantas com aparência de palmeiras ou samambaias arbóreas, mais comuns em regiões tropicais e subtropicais; **Ginkgophyta**, representado hoje por uma única espécie, *Ginkgo biloba*; e **Gnetophyta**, um grupo enigmático com três gêneros distintos (*Gnetum*, *Ephedra*, *Welwitschia*) que possuem algumas características convergentes com as angiospermas. As gimnospermas foram as plantas terrestres dominantes durante a Era Mesozoica (a "Idade dos Répteis" ou "Idade das Gimnospermas").

O ciclo de vida das gimnospermas é fortemente **dominado pela fase esporofítica (diploide, 2n)**, que corresponde à árvore ou arbusto lenhoso que constitui a planta visível. Os **gametófitos (haploides, n)** são extremamente reduzidos, microscópicos e desenvolvem-se dentro de estruturas protegidas do esporófito: o gametófito feminino dentro do óvulo e o gametófito masculino dentro do grão de pólen.`,
      anatomy: `As gimnospermas são predominantemente **plantas lenhosas** (árvores ou arbustos) com **tecidos vasculares** bem desenvolvidos e **crescimento secundário** em espessura (formação de madeira e casca).
- **Xilema:** Nas coníferas e na maioria das outras gimnospermas, o xilema é composto principalmente por **traqueídes** (células condutoras e de sustentação) e parênquima. Os gnetófitos são uma exceção, possuindo também **elementos de vaso** (como as angiospermas), o que é considerado um exemplo de evolução convergente.
- **Floema:** Conduz açúcares e é composto por células crivadas e células albuminosas (análogas às células companheiras das angiospermas).
- **Raízes, Caule e Folhas:** Possuem órgãos verdadeiros. O caule lenhoso permite atingir grandes portes. As folhas exibem grande variação:
    - **Coníferas:** Tipicamente **aciculadas (agulhas)** ou **escamiformes (escamas)**, muitas vezes **perenes** (persistentes por vários anos) e com adaptações para resistir ao frio e à seca (cutícula espessa, estômatos afundados em criptas, área superficial reduzida).
    - **Cicadáceas:** Folhas grandes, **compostas e pinadas**, semelhantes a frondes de samambaias ou folhas de palmeiras, geralmente coriáceas (rígidas).
    - **Ginkgo:** Folhas únicas, **flabeladas (em forma de leque)**, com nervação dicotômica, **decíduas** (caem no outono).
    - **Gnetófitos:** Variadas; folhas largas e semelhantes às de dicotiledôneas em *Gnetum*; folhas pequenas e escamiformes em *Ephedra*; e apenas duas longas folhas que crescem continuamente em *Welwitschia*.
- **Estruturas Reprodutivas:** Não possuem flores verdadeiras. Os esporângios são geralmente agrupados em **estróbilos (cones)**, que são tipicamente unissexuados:
    - **Estróbilos Masculinos (Microstróbilos):** Menores, geralmente herbáceos, produzem os **grãos de pólen** (contendo os gametófitos masculinos).
    - **Estróbilos Femininos (Megastróbilos):** Maiores, geralmente lenhosos (a pinha das coníferas), contêm os **óvulos** (que abrigam os gametófitos femininos e, após fecundação, se tornam sementes).
- **Semente:** A estrutura de dispersão característica. Consiste em:
    - **Embrião (2n):** O futuro esporófito.
    - **Tecido Nutritivo (Endosperma Primário, n):** Derivado do gametófito feminino, fornece alimento ao embrião.
    - **Casca (Tegumento, 2n):** Camada protetora derivada do tegumento do óvulo (tecido do esporófito materno).
A semente fica "nua" sobre a superfície de uma escama ovulífera ou estrutura similar dentro do estróbilo feminino.`,
      reproduction: `O ciclo de vida é **diplobionte heteromórfico** com extrema **dominância esporofítica**. Os gametófitos são microscópicos e dependentes. A reprodução é **independente da água** para a fecundação, graças ao grão de pólen e ao tubo polínico. Todas as gimnospermas são **heterosporadas**.
1.  **Produção de Esporos:**
    *   **Nos Microstróbilos:** Microsporócitos (2n) nos microsporângios sofrem meiose para formar **micrósporos (n)**. Cada micrósporo desenvolve-se, por mitoses, no **grão de pólen** (gametófito masculino imaturo, geralmente com poucas células, incluindo a célula protálica, a célula geradora e a célula do tubo).
    *   **Nos Megastróbilos (Óvulos):** Dentro de cada óvulo, um megasporócito (2n) no megasporângio (nucelo) sofre meiose para formar quatro megásporos (n), dos quais geralmente apenas um sobrevive.
2.  **Desenvolvimento do Gametófito Feminino:** O megásporo funcional desenvolve-se, por mitoses, no **gametófito feminino (n)**, que preenche o óvulo. Este gametófito contém um ou mais **arquegônios**, cada um com uma **oosfera (n)**. O próprio gametófito feminino servirá como tecido nutritivo (endosperma primário) para o futuro embrião.
3.  **Polinização:** Transferência do grão de pólen do microstróbilo para a proximidade do óvulo no megastróbilo. Na vasta maioria das gimnospermas (especialmente coníferas), a polinização é **anemófila (pelo vento)**, exigindo a produção de enormes quantidades de pólen. Em algumas cicadáceas e gnetófitos, a polinização por insetos (entomofilia) pode ocorrer. O pólen geralmente pousa na micrópila (abertura do tegumento) do óvulo.
4.  **Germinação do Pólen e Fecundação:** O grão de pólen germina, formando o **tubo polínico**, que cresce lentamente através do nucelo em direção ao arquegônio. A célula geradora dentro do tubo polínico divide-se para formar dois **núcleos espermáticos (gametas masculinos)**. O tubo polínico libera os núcleos espermáticos perto da oosfera. Um núcleo espermático funde-se com a **oosfera**, formando o **zigoto (2n)**. (Nota: Em *Ginkgo* e cicadáceas, os gametas masculinos são ainda grandes e multiflagelados, um traço primitivo, mas são liberados do tubo polínico já muito próximo ou dentro do arquegônio, não necessitando nadar longas distâncias). Não ocorre dupla fecundação.
5.  **Formação da Semente:** O **zigoto (2n)** desenvolve-se no **embrião (2n)**. O **gametófito feminino (n)** torna-se o **tecido nutritivo (endosperma primário)**. O **tegumento do óvulo (2n)** endurece e forma a **casca da semente**.
6.  **Dispersão da Semente:** A semente madura é liberada do estróbilo. A dispersão pode ocorrer pelo vento (sementes aladas em muitos pinheiros), por animais (zoocoria - aves ou mamíferos que comem estróbilos carnosos ou sementes com arilo, como no teixo ou *Ginkgo*) ou por gravidade.
7.  **Germinação:** Sob condições ambientais favoráveis (umidade, temperatura, luz), a semente germina. O embrião utiliza as reservas do endosperma primário para crescer e estabelecer-se como um novo esporófito.`,
      ecology: {
        distribution: 'Gimnospermas têm distribuição global, mas são particularmente dominantes e características de **climas temperados e frios do Hemisfério Norte**, onde formam extensas florestas boreais (taiga) e florestas montanas (pinheiros, abetos, lariços, espruces). Muitas coníferas são extremamente adaptadas a invernos rigorosos, neve, ventos fortes e solos pobres ou ácidos. Outros grupos têm distribuições mais restritas: cicadáceas são principalmente tropicais e subtropicais; *Ginkgo* é nativo da China mas cultivado mundialmente; *Gnetum* é tropical; *Ephedra* ocorre em regiões áridas e semi-áridas de ambos os hemisférios; e *Welwitschia* é endêmica do deserto do Namibe, na África Austral.',
        ecologicalFunctions: [
          '**Estrutura de Ecossistemas:** São as árvores dominantes em vastos biomas, como a taiga, definindo a estrutura do habitat e influenciando o microclima e a disponibilidade de recursos para outras espécies.',
          '**Produção Primária e Sequestro de Carbono:** Como grandes árvores longevas, são importantes produtores primários e armazenam grandes quantidades de carbono em sua biomassa lenhosa, desempenhando um papel significativo no ciclo global de carbono.',
          '**Ciclagem de Nutrientes:** A decomposição lenta das folhas aciculares das coníferas (serrapilheira) contribui para a formação de solos ácidos (podzóis) e influencia os ciclos de nutrientes em florestas boreais e temperadas.',
          '**Proteção de Bacias Hidrográficas e Solo:** Suas copas interceptam neve e chuva, e seus sistemas radiculares ajudam a estabilizar o solo, prevenindo a erosão em encostas e regulando o fluxo de água.',
          '**Fonte de Alimento e Habitat:** Suas sementes (pinhões), brotos e folhagem servem de alimento para diversos animais (aves, esquilos, cervos, insetos). As florestas fornecem abrigo e locais de nidificação.',
        ],
      },
      importance: `As gimnospermas possuem enorme **importância econômica**, principalmente devido às coníferas:
- **Madeira:** São a principal fonte mundial de madeira macia ("softwood"), utilizada extensivamente na **construção civil**, fabricação de **móveis**, produção de **papel e celulose**.
- **Resinas:** Muitas coníferas produzem resinas que são coletadas para a produção de **terebintina** (solvente), **breu** (usado em vernizes, adesivos, e para dar aderência a arcos de instrumentos musicais), **âmbar** (resina fóssil usada como gema) e óleos essenciais com aplicações em **perfumaria e aromaterapia**.
- **Alimento:** As sementes de várias espécies de pinheiros (*Pinus* spp.), araucárias (*Araucaria* spp.) e *Ginkgo* são comestíveis (pinhões, castanhas de ginkgo) e representam um recurso alimentar importante em algumas culturas.
- **Ornamental:** Muitas gimnospermas (pinheiros, ciprestes, abetos, juníperos, sequoias, *Ginkgo*, cicadáceas) são amplamente cultivadas como **árvores e arbustos ornamentais** em parques, jardins e para paisagismo, devido ao seu porte, forma e folhagem.
- **Medicinal:** Extratos de *Ginkgo biloba* são populares como suplementos para melhorar a memória e a circulação. Compostos de *Ephedra* (efedrina) são usados em medicamentos descongestionantes (com restrições devido a efeitos colaterais). O Taxol, um importante agente quimioterápico contra o câncer, foi originalmente isolado da casca do teixo do Pacífico (*Taxus brevifolia*).

Ecologicamente, as vastas florestas de gimnospermas são cruciais para a **regulação climática global**, a conservação da **biodiversidade** e a manutenção de **serviços ecossistêmicos** como a proteção de bacias hidrográficas.`,
      curiosities: [
        '**Gigantes e Matusaléns:** O grupo inclui os maiores organismos vivos em volume (sequoia-gigante, *Sequoiadendron giganteum*), os mais altos (sequoia-sempre-verde, *Sequoia sempervirens*) e alguns dos mais longevos (pinheiro Bristlecone, *Pinus longaeva*, com indivíduos datados em mais de 4.800 anos).',
        '**Fóssil Vivo:** *Ginkgo biloba* é o único sobrevivente de uma linhagem que era diversa na Era Mesozoica, sendo considerado um "fóssil vivo" por ter mudado muito pouco em milhões de anos.',
        '**Diocia:** Muitas gimnospermas, como *Ginkgo* e as cicadáceas, são **dioicas**, o que significa que existem plantas masculinas (que produzem apenas estróbilos masculinos) e plantas femininas (que produzem apenas estróbilos femininos/óvulos).',
        '**Pólen com "Orelhas":** Os grãos de pólen de muitos pinheiros possuem duas expansões em forma de saco aéreo (sacas alíferas) que ajudam na flutuação e dispersão pelo vento, parecendo "orelhas de Mickey Mouse" ao microscópio.',
        '**Resistência ao Fogo:** Muitas coníferas desenvolveram adaptações ao fogo, como cascas grossas isolantes ou cones serotinosos (que só abrem e liberam as sementes após serem expostos ao calor do fogo).',
        '**A Estranha Welwitschia:** *Welwitschia mirabilis*, um gnetófito do deserto do Namibe, possui apenas duas folhas que crescem continuamente a partir da base ao longo de toda a sua vida (que pode ultrapassar 1.500 anos), ficando rasgadas e desgastadas nas pontas.',
      ],
      quiz: [
        {
          question: 'Qual a característica principal que diferencia as gimnospermas das angiospermas?',
          options: ['Presença de tecido vascular', 'Produção de sementes', 'Ausência de fruto envolvendo a semente', 'Fase esporofítica dominante'],
          correctAnswer: 'Ausência de fruto envolvendo a semente',
          explanation: 'Ambos os grupos produzem sementes, mas nas gimnospermas as sementes são "nuas" (não dentro de um fruto), enquanto nas angiospermas elas são protegidas pelo fruto, que se desenvolve do ovário.',
        },
        {
          question: 'Como ocorre predominantemente a polinização na maioria das gimnospermas, como os pinheiros?',
          options: ['Por insetos atraídos por flores', 'Pela água que transporta o pólen', 'Pelo vento (anemofilia)', 'Por aves que se alimentam de néctar'],
          correctAnswer: 'Pelo vento (anemofilia)',
          explanation: 'A maioria das gimnospermas depende do vento para transportar grandes quantidades de pólen dos estróbilos masculinos para os femininos.',
        },
        {
          question: 'O pinhão, semente comestível da araucária e de alguns pinheiros, contém qual tipo de tecido nutritivo para o embrião?',
          options: ['Endosperma secundário (3n)', 'Endosperma primário (n)', 'Cotilédones (2n)', 'Nucelo (2n)'],
          correctAnswer: 'Endosperma primário (n)',
          explanation: 'Nas gimnospermas, o tecido nutritivo da semente é o próprio gametófito feminino (haploide, n), formado antes da fecundação, chamado de endosperma primário.',
        },
      ],
    },
  },

  // Angiospermas
  {
    id: 'angiospermas',
    commonName: 'Angiospermas',
    scientificName: 'Angiospermae / Magnoliophyta',
    description: 'Grupo mais diverso e dominante, com flores e frutos protegendo as sementes. Ocupam quase todos os ecossistemas.',
    image: 'https://picsum.photos/seed/angiospermas/400/300',
    imageHint: 'colorful flowers butterfly garden',
    vascular: true,
    seeds: true,
    flowers: true,
    fruits: true,
    reproductionType: 'Sementes',
    waterForReproduction: false, // For fertilization
    dominantPhase: 'Esporófito',
    habitat: 'Diversos (Global)',
    details: {
      introduction: `As angiospermas (do grego *angeion*, vaso/urna, e *sperma*, semente), também conhecidas como **plantas com flores** ou Magnoliophyta, representam o grupo mais recente, diverso e ecologicamente dominante de plantas na Terra. Surgiram provavelmente no início do período Cretáceo, há cerca de 140 milhões de anos, e experimentaram uma rápida e espetacular diversificação (irradiação adaptativa), tornando-se as plantas predominantes na maioria dos ecossistemas terrestres a partir do final do Cretáceo. Com estimativas variando de 250.000 a mais de 400.000 espécies descritas, elas superam em muito todos os outros grupos de plantas combinados, exibindo uma incrível variedade de formas de vida, desde minúsculas ervas aquáticas até árvores monumentais.

As principais **inovações evolutivas** que distinguem as angiospermas e contribuíram para seu sucesso são a **flor** e o **fruto**. A **flor** é uma estrutura reprodutiva complexa e especializada, frequentemente adaptada para atrair animais polinizadores (insetos, aves, morcegos, etc.) através de cores, formas, odores e recompensas (néctar, pólen). Essa interação mutualística com polinizadores tornou a transferência de pólen (polinização) muito mais eficiente e direcionada do que a dependência do vento (anemofilia) predominante nas gimnospermas. O **fruto**, que se desenvolve a partir do ovário da flor (e às vezes de outras partes florais) após a fecundação, serve para **proteger a(s) semente(s)** ("semente no vaso") e, crucialmente, para **facilitar sua dispersão** por diversos agentes (animais, vento, água).

O ciclo de vida das angiospermas é caracterizado por uma fase **esporofítica (diploide, 2n) dominante** e complexa (a planta que vemos), enquanto os **gametófitos (haploides, n)** são ainda mais reduzidos do que nas gimnospermas, sendo microscópicos e totalmente dependentes do esporófito (contidos dentro da flor – grão de pólen e saco embrionário). Outra característica exclusiva e fundamental das angiospermas é a **dupla fecundação**, um processo que leva à formação tanto do zigoto (que origina o embrião) quanto do **endosperma (geralmente triploide, 3n)**, um tecido nutritivo especializado que sustenta o desenvolvimento inicial do embrião.`,
      anatomy: `Angiospermas exibem a maior diversidade morfológica entre as plantas, mas compartilham características anatômicas avançadas:
- **Tecidos Vasculares:** Possuem os sistemas de xilema e floema mais eficientes. O **xilema**, além de traqueídes, contém **elementos de vaso**, que são células mais largas e eficientes na condução de água. O **floema** é composto por **elementos de tubo crivado** associados a **células companheiras**, que controlam metabolicamente o transporte de açúcares (seiva elaborada).
- **Raízes, Caule e Folhas:** Apresentam uma imensa variedade de formas, estruturas e adaptações nesses órgãos vegetativos, refletindo a ocupação de múltiplos nichos ecológicos. As folhas, em particular, mostram grande diversidade em forma, tamanho, textura, margem e padrão de nervação.
- **Flor:** A estrutura reprodutiva definidora. Uma flor "típica" ou completa é composta por quatro conjuntos de peças florais modificadas (verticilos), inseridas em um eixo chamado receptáculo:
    - **Cálice:** Verticilo mais externo, formado por **sépalas** (geralmente verdes e protetoras do botão floral).
    - **Corola:** Verticilo seguinte, formado por **pétalas** (frequentemente coloridas, vistosas e/ou odoríferas para atrair polinizadores). Cálice e corola juntos formam o **perianto**.
    - **Androceu:** Conjunto dos órgãos masculinos, os **estames**. Cada estame geralmente consiste em um **filete** (haste) e uma **antera** (terminal, contendo os sacos polínicos onde o pólen é produzido).
    - **Gineceu (ou Pistilo):** Órgão feminino central, formado por um ou mais **carpelos** (folhas modificadas que contêm os óvulos). Os carpelos podem estar separados ou fundidos. Um gineceu típico (pistilo) consiste em **estigma** (superfície receptiva ao pólen), **estilete** (haste que conecta o estigma ao ovário) e **ovário** (base alargada que contém um ou mais **óvulos**).
- **Óvulo:** Estrutura dentro do ovário que contém o gametófito feminino (saco embrionário) e que, após a fecundação, se desenvolverá na semente.
- **Semente:** Unidade de dispersão madura, originada do óvulo fecundado. Contém:
    - **Embrião (2n):** O novo esporófito em miniatura.
    - **Endosperma (geralmente 3n):** Tecido nutritivo resultante da dupla fecundação (em algumas sementes, os nutrientes são armazenados nos cotilédones).
    - **Casca (Tegumento, 2n):** Camada protetora derivada dos tegumentos do óvulo.
- **Fruto:** Estrutura característica que se desenvolve primariamente do **ovário** (e às vezes de outras partes florais) após a fecundação. O fruto **envolve e protege a(s) semente(s)** e desempenha um papel crucial na sua **dispersão**. Apresenta uma enorme diversidade de tipos (carnosos como bagas, drupas, pomos; secos deiscentes como legumes, cápsulas, folículos; secos indeiscentes como aquênios, cariopses, sâmaras).`,
      reproduction: `O ciclo de vida é **diplobionte heteromórfico** com extrema **dominância esporofítica**. Os gametófitos são microscópicos e dependentes. A reprodução sexuada envolve **flores, polinização, dupla fecundação, sementes e frutos**.
1.  **Produção de Esporos (Heterosporia) e Gametófitos:**
    *   **Na Antera (Microsporângio):** Microsporócitos (2n) sofrem meiose, formando **micrósporos (n)**. Cada micrósporo divide-se mitoticamente para formar o **grão de pólen** (gametófito masculino imaturo), geralmente contendo duas células: a **célula do tubo** e a **célula geradora**.
    *   **No Óvulo (Megasporângio):** Um megasporócito (2n) sofre meiose, formando quatro megásporos (n), dos quais geralmente apenas um sobrevive. Este megásporo funcional divide-se mitoticamente para formar o **saco embrionário** (gametófito feminino), tipicamente com 7 células e 8 núcleos, incluindo a **oosfera (n)** (gameta feminino) e a **célula central** (geralmente com dois núcleos polares, n+n).
2.  **Polinização:** Transferência do grão de pólen da antera para o estigma do pistilo. Pode ocorrer por diversos vetores (agentes):
    *   **Zoofilia (animais):** A forma mais comum. Inclui **entomofilia** (insetos - abelhas, vespas, borboletas, mariposas, besouros, moscas), **ornitofilia** (aves - beija-flores, sanhaços), **quiropterofilia** (morcegos) e, menos frequentemente, outros mamíferos. As flores frequentemente exibem **síndromes de polinização** (conjunto de características adaptadas a um tipo específico de polinizador).
    *   **Anemofilia (vento):** Comum em gramíneas, carvalhos, bétulas. Flores geralmente pequenas, discretas, sem néctar ou odor, produzindo grandes quantidades de pólen leve.
    *   **Hidrofilia (água):** Rara, ocorre em algumas plantas aquáticas submersas.
3.  **Germinação do Pólen e Dupla Fecundação:** Após pousar no estigma compatível, o grão de pólen absorve substâncias e germina, formando o **tubo polínico**, que cresce através do estilete em direção ao ovário e penetra no óvulo (geralmente pela micrópila). Dentro do tubo polínico, a célula geradora divide-se formando **dois núcleos espermáticos (n)** (gametas masculinos). O tubo polínico libera os dois núcleos espermáticos dentro do saco embrionário:
    *   **Primeira Fecundação:** Um núcleo espermático funde-se com a **oosfera (n)**, formando o **zigoto (2n)**.
    *   **Segunda Fecundação:** O outro núcleo espermático funde-se com a **célula central (n+n)**, formando a **célula-mãe do endosperma (geralmente 3n)**. Este processo simultâneo é a **dupla fecundação**, uma sinapomorfia (característica derivada exclusiva) das angiospermas.
4.  **Desenvolvimento Pós-fecundação (Formação da Semente e do Fruto):**
    *   O **zigoto (2n)** desenvolve-se no **embrião (2n)**, que consiste em eixo embrionário e um ou dois cotilédones (folhas embrionárias).
    *   A **célula-mãe do endosperma (3n)** desenvolve-se no **endosperma**, um tecido rico em reservas nutritivas (amido, óleos, proteínas) que alimentará o embrião. (Em algumas espécies, o endosperma é consumido precocemente e as reservas são armazenadas nos cotilédones, como no feijão).
    *   O **óvulo** como um todo (tegumentos, embrião, endosperma) transforma-se na **semente**.
    *   O **ovário** da flor cresce e amadurece, transformando-se no **fruto**. As paredes do ovário formam o **pericarpo** do fruto (geralmente dividido em epicarpo, mesocarpo e endocarpo). Outras partes florais (receptáculo, pétalas) podem às vezes participar na formação do fruto (frutos acessórios, como a maçã).
5.  **Dispersão do Fruto e da Semente:** O fruto desempenha um papel central na dispersão das sementes para longe da planta-mãe, utilizando diversos mecanismos e agentes:
    *   **Zoocoria (animais):** Frutos carnosos e coloridos atraem animais que os comem e dispersam as sementes em suas fezes (endozoocoria); frutos com ganchos ou espinhos aderem ao pelo ou penas de animais (epizoocoria).
    *   **Anemocoria (vento):** Frutos ou sementes leves, com alas ou plumas (dente-de-leão, sâmaras de bordos).
    *   **Hidrocoria (água):** Frutos ou sementes que flutuam (coco).
    *   **Autocoria (dispersão própria):** Frutos que se abrem explosivamente, lançando as sementes (mamona, algumas leguminosas).
6.  **Germinação da Semente:** Em condições adequadas de água, temperatura e oxigênio (e às vezes luz ou quebra de dormência), a semente germina. O embrião retoma o crescimento, utilizando as reservas nutritivas, e emerge como uma plântula (novo esporófito), completando o ciclo.

A **reprodução assexuada (vegetativa)** é também muito comum e diversificada nas angiospermas, ocorrendo através de estolhos, rizomas, tubérculos, bulbos, cormos, ou por apomixia (formação de sementes sem fecundação).`,
      ecology: {
        distribution: 'Angiospermas são o grupo de plantas mais **cosmopolita**, dominando a vegetação da vasta maioria dos **ecossistemas terrestres** do planeta, desde as florestas tropicais úmidas (onde atingem o pico de diversidade) até desertos áridos, tundras árticas, campos, savanas, manguezais e montanhas. Também colonizaram **ambientes aquáticos**, com muitas espécies vivendo em água doce (lagos, rios) e algumas poucas em ambientes marinhos (ervas marinhas como *Zostera*). Sua incrível plasticidade fenotípica e diversidade de adaptações fisiológicas e reprodutivas permitiram-lhes ocupar praticamente todos os nichos ecológicos disponíveis para plantas.',
        ecologicalFunctions: [
          '**Base das Cadeias Alimentares Terrestres:** Como os principais **produtores primários**, as angiospermas formam a base energética que sustenta direta ou indiretamente a grande maioria dos consumidores (herbívoros, carnívoros, onívoros, decompositores) nos ecossistemas terrestres.',
          '**Estruturação de Habitats:** Formam a arquitetura tridimensional de ecossistemas complexos como florestas, savanas e campos, criando uma miríade de microhabitats, fornecendo abrigo, locais de nidificação e recursos (alimento, água retida) para inúmeras outras espécies de plantas, animais, fungos e microrganismos.',
          '**Regulação de Ciclos Globais:** Desempenham um papel central nos ciclos biogeoquímicos globais, especialmente nos ciclos do **carbono** (através da fotossíntese e respiração), da **água** (absorção do solo e transpiração para a atmosfera – evapotranspiração) e de **nutrientes** (absorção do solo, incorporação na biomassa, decomposição).',
          '**Interações Mutualísticas:** Mantêm relações coevolutivas complexas e vitais com outras espécies, destacando-se as interações com **animais polinizadores** (que garantem a reprodução sexuada) e **animais dispersores de sementes** (que garantem a colonização de novas áreas). Também formam micorrizas (simbiose com fungos nas raízes) e interações com bactérias fixadoras de nitrogênio (em leguminosas).',
          '**Influência Climática:** A cobertura vegetal formada por angiospermas influencia o clima local e regional através do albedo (refletividade da superfície), do sombreamento e da liberação de vapor d\'água pela transpiração.',
          '**Manutenção da Biodiversidade:** A própria diversidade das angiospermas sustenta uma vasta diversidade de outros organismos que dependem delas direta ou indiretamente.',
        ],
      },
      importance: `A importância das angiospermas para a biosfera e, em particular, para a civilização humana é **absolutamente fundamental e imensurável**. Elas são a fonte da **maior parte da nossa alimentação**, seja diretamente (grãos como arroz, trigo, milho, cevada; tubérculos como batata, mandioca; leguminosas como feijão, soja, lentilha; frutas; hortaliças; óleos vegetais; açúcar; especiarias) ou indiretamente (como forragem para animais de criação).
Fornecem uma vasta gama de **matérias-primas essenciais**:
- **Fibras:** Algodão, linho, juta, cânhamo, rami (para vestuário, cordas, tecidos industriais).
- **Madeira:** Muitas angiospermas (carvalhos, mogno, ipê, eucalipto) fornecem madeira de lei ("hardwood") para construção, móveis, pisos, instrumentos musicais e produção de celulose.
- **Medicamentos:** Uma proporção significativa dos fármacos modernos foi originalmente isolada de plantas com flores ou são derivados sintéticos de compostos vegetais (ex: morfina da papoula, quinina da quina, digitálicos da dedaleira, muitos quimioterápicos). A medicina tradicional em todo o mundo depende fortemente de plantas angiospérmicas.
- **Combustíveis:** Além da lenha, óleos vegetais (soja, palma, mamona) são usados para produzir biodiesel, e açúcares (cana, milho) para produzir etanol.
- **Outros Produtos:** Óleos essenciais (perfumaria, cosméticos, aromaterapia), corantes naturais, borracha (da seringueira), látex, resinas, taninos, bebidas estimulantes (café, chá, cacau), e inúmeros outros compostos e materiais.

Culturalmente, as **flores** têm um profundo **valor estético, simbólico e ornamental** em praticamente todas as sociedades humanas, sendo usadas em celebrações, rituais, presentes, decoração de interiores e paisagismo. A **agricultura**, base da sedentarização e desenvolvimento das civilizações, é quase inteiramente focada no cultivo de espécies de angiospermas domesticadas.
Ecologicamente, a manutenção da diversidade e da cobertura vegetal de angiospermas é vital para a **estabilidade dos ecossistemas**, a conservação da **biodiversidade global** e a provisão de **serviços ecossistêmicos** essenciais (produção de oxigênio, regulação climática, purificação da água, controle da erosão). A perda acelerada de espécies e habitats de angiospermas devido às atividades humanas representa uma das maiores crises ambientais contemporâneas.`,
      curiosities: [
        '**Monocotiledôneas vs. Eudicotiledôneas:** As angiospermas são tradicionalmente divididas nestes dois grandes grupos (e alguns grupos basais menores). Monocotiledôneas (ex: gramíneas, palmeiras, orquídeas, lírios) geralmente têm um cotilédone na semente, folhas com nervuras paralelas, peças florais em múltiplos de 3 e sistema radicular fasciculado. Eudicotiledôneas (ex: feijão, rosas, carvalhos, margaridas) geralmente têm dois cotilédones, folhas com nervuras reticuladas, peças florais em múltiplos de 4 ou 5 e sistema radicular pivotante.',
        '**A Menor Flor:** A menor planta com flor do mundo pertence ao gênero *Wolffia* (família Araceae), minúsculos organismos aquáticos flutuantes com menos de 1 mm de comprimento.',
        '**A Maior Flor:** A maior flor individual conhecida é a da *Rafflesia arnoldii*, uma planta parasita de Sumatra, que pode atingir quase um metro de diâmetro e exala um odor fétido de carne em decomposição para atrair moscas como polinizadores.',
        '**A Maior Inflorescência:** A maior inflorescência (conjunto de flores) não ramificada é a do jarro-titã (*Amorphophallus titanum*), que também possui odor de carniça e pode atingir mais de 3 metros de altura.',
        '**Engenhosidade na Polinização:** As orquídeas são famosas por seus mecanismos de polinização extremamente especializados e muitas vezes bizarros, incluindo mimetismo de insetos fêmeas (pseudocopulação), armadilhas e sistemas complexos de alavancas para depositar pólen no polinizador.',
        '**Economia da Dupla Fecundação:** A formação do endosperma (tecido nutritivo) somente *após* a fecundação da oosfera é vista como uma estratégia econômica, garantindo que a planta-mãe só invista recursos nutritivos em óvulos que foram efetivamente fertilizados.',
        '**Frutos que Explodem:** Alguns frutos, como os da mamona (*Ricinus communis*) ou da ervilha-de-cheiro (*Lathyrus odoratus*), desenvolvem tensão em suas paredes à medida que secam e se abrem explosivamente (deiscência explosiva), lançando as sementes a distância.',
      ],
      quiz: [
        {
          question: 'Quais são as duas estruturas reprodutivas exclusivas que definem as angiospermas?',
          options: ['Sementes e tecido vascular', 'Flores e frutos', 'Esporos e rizoides', 'Cones (estróbilos) e pólen'],
          correctAnswer: 'Flores e frutos',
          explanation: 'A flor é a estrutura reprodutiva especializada para a polinização (geralmente por animais), e o fruto desenvolve-se do ovário para proteger e dispersar as sementes.',
        },
        {
          question: 'O que é a dupla fecundação, um processo único das angiospermas?',
          options: [
            'Dois grãos de pólen fecundam o mesmo óvulo.',
            'Um núcleo espermático fecunda a oosfera (formando o zigoto 2n) e o outro fecunda a célula central (formando o endosperma 3n).',
            'A formação de dois embriões idênticos na mesma semente.',
            'A necessidade de dois polinizadores diferentes para a fecundação ocorrer.',
          ],
          correctAnswer: 'Um núcleo espermático fecunda a oosfera (formando o zigoto 2n) e o outro fecunda a célula central (formando o endosperma 3n).',
          explanation: 'Este processo garante a formação tanto do embrião (futura planta) quanto de um tecido nutritivo (endosperma) para sustentá-lo, sendo altamente eficiente.',
        },
        {
          question: 'O fruto das angiospermas, como uma maçã ou um tomate, desenvolve-se primariamente a partir de qual parte da flor?',
          options: ['Pétala', 'Sépala', 'Ovário', 'Estame'],
          correctAnswer: 'Ovário',
          explanation: 'Após a fecundação, as paredes do ovário (que contém os óvulos/futuras sementes) crescem e se modificam para formar o pericarpo do fruto. Outras partes florais podem às vezes contribuir (frutos acessórios).',
        },
      ],
    },
  },
];
