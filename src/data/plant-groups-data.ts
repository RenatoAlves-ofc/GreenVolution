
import type { PlantGroupData } from '@/types/plant-group-types';

export const plantGroupsData: PlantGroupData[] = [
  // Briófitas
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
    reproductionType: 'Esporos',
    waterForReproduction: true,
    dominantPhase: 'Gametófito',
    habitat: 'Úmido/Sombra',
    details: {
      introduction: `As briófitas são um grupo de plantas relativamente simples, consideradas as pioneiras na conquista do ambiente terrestre pelas plantas, há cerca de 470 milhões de anos. Elas representam uma transição crucial da vida aquática para a terrestre, embora ainda mantenham uma forte dependência da água, especialmente para a reprodução. Este grupo inclui os musgos, as hepáticas e os antóceros.
Caracterizam-se principalmente pela ausência de tecidos vasculares verdadeiros (xilema e floema), o que limita seu tamanho e as confina, em sua maioria, a ambientes úmidos e sombreados. O ciclo de vida das briófitas é marcado pela alternância de gerações, com uma fase gametofítica (produtora de gametas) dominante e visível, e uma fase esporofítica (produtora de esporos) geralmente menor e dependente nutricionalmente do gametófito.
Ecologicamente, as briófitas desempenham papéis importantes, como a retenção de umidade no solo, a prevenção da erosão e a formação de substrato para outras plantas em processos de sucessão ecológica primária. São organismos resilientes, capazes de sobreviver em condições adversas, entrando em estado de dormência durante períodos de seca.`,
      anatomy: `A estrutura corporal das briófitas é relativamente simples em comparação com plantas vasculares. Em vez de raízes, caules e folhas verdadeiras, muitas apresentam estruturas análogas:
- **Rizoides:** Filamentos que ancoram a planta ao substrato, mas com função limitada na absorção de água e nutrientes (a absorção ocorre principalmente pela superfície do corpo).
- **Cauloide:** Eixo semelhante a um caule, que sustenta as estruturas fotossintetizantes.
- **Filoides:** Estruturas laminares semelhantes a folhas, geralmente com apenas uma camada de células (exceto na nervura central em alguns musgos), responsáveis pela fotossíntese.
A ausência de tecido vascular (xilema e floema) significa que o transporte de água e nutrientes ocorre célula a célula por difusão e osmose, um processo lento que restringe o tamanho máximo que essas plantas podem atingir. Algumas briófitas possuem células especializadas para condução (hidroides para água e leptoides para açúcares), mas não formam um sistema vascular verdadeiro. O corpo do gametófito pode ser taloso (achatado, como em muitas hepáticas) ou folhoso (com cauloides e filoides, como nos musgos).`,
      reproduction: `O ciclo de vida das briófitas é do tipo **alternância de gerações heteromórfica**, com o **gametófito (n) sendo a fase dominante**, duradoura e fotossintetizante. O **esporófito (2n)** é menor, geralmente não fotossintetizante (ou pouco), e depende nutricionalmente do gametófito para sobreviver.
1.  **Produção de Gametas:** O gametófito maduro produz gametas em estruturas especializadas: anterídios (masculinos) produzem anterozoides (gametas masculinos flagelados) e arquegônios (femininos) produzem a oosfera (gameta feminino imóvel).
2.  **Fecundação:** A fecundação é **dependente da água**. Os anterozoides precisam nadar em uma película de água (orvalho, chuva) para alcançar o arquegônio e fecundar a oosfera.
3.  **Formação do Esporófito:** O zigoto (2n) formado desenvolve-se dentro do arquegônio, dando origem ao esporófito. O esporófito típico consiste em pé (fixação e absorção), haste e cápsula (esporângio).
4.  **Produção de Esporos:** Dentro da cápsula, ocorre meiose, produzindo **esporos (n)**.
5.  **Dispersão e Germinação:** Os esporos são liberados (muitas vezes com mecanismos higroscópicos que auxiliam a dispersão pelo vento) e, ao encontrar condições favoráveis (umidade, luz), germinam formando um **protonema** (estrutura filamentosa ou talosa inicial).
6.  **Desenvolvimento do Gametófito:** O protonema desenvolve gemas que darão origem a novos gametófitos, completando o ciclo.
As briófitas também podem se reproduzir assexuadamente por fragmentação ou através de estruturas especializadas chamadas **propágulos** ou **gemas**.`,
      ecology: {
        distribution: 'Briófitas são encontradas em quase todo o mundo, desde regiões polares até desertos e trópicos, mas são mais abundantes e diversas em **ambientes úmidos e sombreados**, como florestas temperadas e tropicais, margens de rios, rochas úmidas e troncos de árvores. Sua dependência da água para reprodução e a falta de cutícula espessa limitam sua ocorrência em locais excessivamente secos ou expostos ao sol intenso, embora algumas espécies tenham adaptações notáveis à dessecação (poiquiloidria).',
        ecologicalFunctions: [
          '**Pioneirismo:** São frequentemente as primeiras plantas a colonizar substratos nus, como rochas e solo exposto após perturbações, iniciando a sucessão ecológica.',
          '**Formação de Solo:** Contribuem para a decomposição de rochas (intemperismo biológico) e acumulam matéria orgânica, ajudando a formar as camadas iniciais do solo.',
          '**Ciclo da Água e Nutrientes:** Formam tapetes densos que absorvem e retêm grandes quantidades de água da chuva, reduzindo o escoamento superficial e a erosão. Também interceptam nutrientes da atmosfera.',
          '**Microhabitat:** Criam microambientes úmidos e protegidos que servem de habitat e fonte de alimento para diversos invertebrados (insetos, ácaros, tardígrados) e outros microrganismos.',
          '**Bioindicadores:** Muitas espécies de briófitas são sensíveis à poluição do ar (especialmente dióxido de enxofre e metais pesados) e alterações na qualidade da água, sendo usadas como indicadores ambientais.',
        ],
      },
      importance: `As briófitas, apesar de seu tamanho modesto, possuem grande importância ecológica como organismos pioneiros e reguladores hídricos. Seu papel na formação inicial do solo é crucial para o estabelecimento de outras plantas.
Historicamente, o musgo do gênero *Sphagnum* (musgo-de-turfeira) foi utilizado como material de curativo devido às suas propriedades absorventes e anti-sépticas, especialmente durante guerras. A turfa, formada pela decomposição parcial de *Sphagnum* em pântanos, é um importante combustível fóssil em algumas regiões e é usada como condicionador de solo na horticultura.
Culturalmente, musgos são frequentemente usados em arranjos florais, presépios e modelismo para criar paisagens em miniatura. Em algumas culturas, podem ter simbolismos associados à humildade, resiliência e ao antigo.`,
      curiosities: [
        'Algumas briófitas podem sobreviver em estado de completa desidratação por longos períodos, reidratando e retomando suas atividades metabólicas rapidamente quando a água volta a estar disponível (poiquiloidria).',
        'Os musgos do gênero *Sphagnum* podem absorver até 20 vezes o seu peso seco em água.',
        'Existem briófitas aquáticas e até mesmo algumas espécies que vivem em desertos extremos.',
        'Antóceros possuem uma simbiose única com cianobactérias fixadoras de nitrogênio dentro de seus tecidos.',
        'A maior briófita conhecida é a *Dawsonia superba*, um musgo da Australásia que pode atingir mais de 50 cm de altura.',
      ],
      quiz: [
        {
          question: 'Qual é a fase dominante no ciclo de vida das briófitas?',
          options: ['Esporófito (2n)', 'Gametófito (n)', 'Protonema', 'Zigoto'],
          correctAnswer: 'Gametófito (n)',
        },
        {
          question: 'Qual estrutura é responsável pela ancoragem da briófita ao substrato?',
          options: ['Raiz verdadeira', 'Rizoide', 'Cauloide', 'Esporângio'],
          correctAnswer: 'Rizoide',
        },
        {
          question: 'A reprodução sexuada das briófitas depende fundamentalmente de qual fator ambiental?',
          options: ['Vento', 'Insetos', 'Água', 'Luz solar intensa'],
          correctAnswer: 'Água',
        },
      ],
    },
  },

  // Pteridófitas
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
    reproductionType: 'Esporos',
    waterForReproduction: true,
    dominantPhase: 'Esporófito',
    habitat: 'Úmido/Sombra',
    details: {
      introduction: `As pteridófitas representam um marco evolutivo significativo no reino vegetal: foram as primeiras plantas a desenvolverem um sistema vascular verdadeiro (xilema e floema). Essa inovação, surgida há cerca de 425 milhões de anos, permitiu um transporte eficiente de água e nutrientes, possibilitando que essas plantas atingissem tamanhos muito maiores que as briófitas e colonizassem uma variedade maior de ambientes terrestres. O grupo inclui as conhecidas samambaias (ou fetos), além das cavalinhas, licopódios e psilotáceas.
Apesar do avanço vascular, as pteridófitas ainda compartilham com as briófitas a dependência da água para a fecundação, pois seus gametas masculinos (anterozoides) são flagelados e precisam nadar até o gameta feminino. Diferentemente das briófitas, o ciclo de vida das pteridófitas é dominado pela fase esporofítica (2n), que é a planta grande e visível que geralmente associamos a uma samambaia. O gametófito (n), chamado protalo, é pequeno, geralmente de vida curta e independente do esporófito.
As pteridófitas tiveram seu apogeu durante o período Carbonífero (cerca de 360-300 milhões de anos atrás), formando vastas florestas cujos restos fossilizados deram origem a grandes depósitos de carvão mineral. Hoje, embora menos dominantes, continuam sendo um grupo diverso e ecologicamente importante em muitos ecossistemas, especialmente em florestas úmidas e tropicais.`,
      anatomy: `A principal característica anatômica das pteridófitas é a presença de **tecidos vasculares**:
- **Xilema:** Responsável pelo transporte de água e sais minerais das raízes para o restante da planta, e também pela sustentação mecânica (devido à presença de lignina).
- **Floema:** Responsável pelo transporte de açúcares (produzidos na fotossíntese) das folhas para outras partes da planta.
Essa organização vascular permite o desenvolvimento de órgãos verdadeiros:
- **Raízes:** Absorvem água e nutrientes do solo e ancoram a planta.
- **Caule:** Geralmente subterrâneo (rizoma), mas pode ser ereto em algumas espécies. Sustenta as folhas e armazena reservas.
- **Folhas:** São os principais órgãos fotossintetizantes. Nas samambaias, as folhas são frequentemente grandes e complexas, chamadas **frondes**, e podem apresentar divisões (pinas). As folhas jovens muitas vezes se desenvolvem enroladas, formando uma estrutura chamada **báculo**. Na face inferior de algumas frondes (ou em frondes especializadas), formam-se os **soros**, que são agrupamentos de esporângios.
A presença de lignina no xilema confere rigidez e sustentação, permitindo que as pteridófitas alcancem portes maiores que as briófitas.`,
      reproduction: `O ciclo de vida das pteridófitas também é uma **alternância de gerações heteromórfica**, mas com o **esporófito (2n) sendo a fase dominante**, complexa e duradoura. O **gametófito (n)**, chamado **protalo**, é pequeno, geralmente fotossintetizante, de vida livre (independente do esporófito) e de curta duração.
1.  **Produção de Esporos:** O esporófito maduro (a samambaia visível) produz esporos (n) por meiose em estruturas chamadas **esporângios**, geralmente agrupados em **soros** na face inferior das frondes. A maioria das pteridófitas é **isosporada** (produz um único tipo de esporo que origina um gametófito bissexuado), mas algumas são **heterosporadas** (produzem micrósporos que originam gametófitos masculinos e megásporos que originam gametófitos femininos).
2.  **Dispersão e Germinação:** Os esporos são liberados e dispersos pelo vento. Ao encontrar condições favoráveis (umidade, luz), germinam e desenvolvem-se no **protalo (gametófito)**.
3.  **Produção de Gametas:** O protalo (geralmente pequeno, em forma de coração e fotossintetizante) produz gametas: anterídios produzem anterozoides flagelados, e arquegônios produzem a oosfera.
4.  **Fecundação:** Assim como nas briófitas, a fecundação é **dependente da água**. Os anterozoides nadam até o arquegônio para fecundar a oosfera.
5.  **Formação do Esporófito Jovem:** O zigoto (2n) formado desenvolve-se sobre o protalo, formando um esporófito jovem que inicialmente depende do gametófito, mas logo desenvolve raízes e folhas próprias, tornando-se independente. O protalo geralmente degenera após o estabelecimento do esporófito.
6.  **Desenvolvimento do Esporófito Maduro:** O esporófito jovem cresce e torna-se a planta vascular dominante, completando o ciclo.
A reprodução assexuada também ocorre, principalmente através da fragmentação do rizoma.`,
      ecology: {
        distribution: 'Pteridófitas são encontradas em diversos habitats ao redor do mundo, mas atingem maior diversidade e abundância em **regiões tropicais e subtropicais úmidas e sombreadas**, como o sub-bosque de florestas. Muitas espécies são epífitas (crescem sobre outras plantas) ou rupícolas (crescem sobre rochas). Algumas espécies adaptaram-se a ambientes mais secos ou aquáticos (como *Salvinia* e *Azolla*). Sua dependência da água para a fecundação ainda restringe a colonização de ambientes extremamente áridos.',
        ecologicalFunctions: [
          '**Cobertura do Solo:** Em sub-bosques, formam densas coberturas que ajudam a manter a umidade do solo e reduzir a erosão.',
          '**Habitat e Alimento:** Suas frondes e rizomas fornecem abrigo e alimento para diversos animais, incluindo insetos e outros invertebrados.',
          '**Sucessão Ecológica:** Algumas espécies são pioneiras em áreas perturbadas ou clareiras.',
          '**Formação de Carvão (Histórico):** As grandes florestas de pteridófitas do Carbonífero foram fundamentais na formação dos depósitos de carvão mineral que utilizamos hoje.',
          '**Fixação de Nitrogênio (Simbiontes):** Algumas pteridófitas aquáticas, como *Azolla*, possuem simbiose com cianobactérias fixadoras de nitrogênio (*Anabaena azollae*), sendo importantes para a fertilização de campos de arroz em algumas regiões.',
        ],
      },
      importance: `As pteridófitas são importantes componentes da biodiversidade, especialmente em ecossistemas florestais úmidos. Muitas espécies de samambaias são amplamente cultivadas como **plantas ornamentais** devido à beleza de suas frondes.
Algumas espécies, como o broto de samambaia (*Matteuccia struthiopteris*), são consumidas como alimento em certas culturas (fiddleheads). Espécies do gênero *Equisetum* (cavalinhas) são ricas em sílica e foram usadas tradicionalmente para polir metais e madeira, além de terem aplicações na medicina popular como diurético e remineralizante.
Cientificamente, o estudo das pteridófitas é crucial para entender a evolução das plantas vasculares e a transição para a reprodução por sementes. O xaxim, um substrato anteriormente muito utilizado em jardinagem, era extraído do caule arborescente de algumas espécies de samambaias (*Dicksonia sellowiana*), mas sua exploração tornou-se insustentável e hoje é proibida ou restrita em muitos locais.`,
      curiosities: [
        'O período Carbonífero é conhecido como a "Idade das Samambaias" devido à dominância de pteridófitas arbóreas gigantes.',
        'As folhas das samambaias (frondes) são consideradas megafilos, evolutivamente distintas dos microfilos encontrados em licopódios.',
        'Algumas samambaias, como a *Ophioglossum reticulatum*, possuem o maior número de cromossomos conhecido entre os seres vivos (mais de 1200).',
        'Os soros das samambaias podem ter formas variadas (redondos, lineares, reniformes) e sua disposição é importante para a identificação das espécies.',
        'Cavalinhas (*Equisetum*) possuem caules articulados e ricos em sílica, o que lhes confere uma textura áspera.',
      ],
      quiz: [
        {
          question: 'Qual a principal inovação evolutiva das pteridófitas em relação às briófitas?',
          options: ['Produção de sementes', 'Presença de flores', 'Desenvolvimento de tecido vascular', 'Fase gametofítica dominante'],
          correctAnswer: 'Desenvolvimento de tecido vascular',
        },
        {
          question: 'Como é chamado o gametófito das samambaias?',
          options: ['Rizoma', 'Báculo', 'Protalo', 'Esporângio'],
          correctAnswer: 'Protalo',
        },
        {
          question: 'Os soros, encontrados nas frondes de muitas samambaias, contêm o quê?',
          options: ['Gametas', 'Sementes', 'Esporângios', 'Rizoides'],
          correctAnswer: 'Esporângios',
        },
      ],
    },
  },

  // Gimnospermas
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
    reproductionType: 'Sementes',
    waterForReproduction: false,
    dominantPhase: 'Esporófito',
    habitat: 'Temperado/Frio',
    details: {
      introduction: `As gimnospermas marcam outra grande revolução na história das plantas: a **evolução da semente**. Surgidas há cerca de 360 milhões de anos, no Devoniano, essas plantas vasculares desenvolveram uma estrutura complexa – a semente – que protege e nutre o embrião, permitindo maior sucesso reprodutivo e a conquista definitiva do ambiente terrestre, independentemente da água para a fecundação. O termo "gimnosperma" significa "semente nua", referindo-se ao fato de que suas sementes não são envolvidas por um fruto (como nas angiospermas).
Este grupo diversificado inclui as coníferas (pinheiros, abetos, sequoias), as cicadáceas (semelhantes a palmeiras, mas não relacionadas), o ginkgo (uma única espécie sobrevivente, *Ginkgo biloba*) e os gnetófitos (um grupo peculiar com algumas características semelhantes às angiospermas). As gimnospermas dominaram as paisagens terrestres durante a Era Mesozoica (a "Idade dos Dinossauros").
O ciclo de vida das gimnospermas é fortemente dominado pela fase esporofítica (2n), que corresponde à árvore ou arbusto que vemos. O gametófito é extremamente reduzido e desenvolve-se dentro de estruturas do esporófito (o gametófito feminino dentro do óvulo e o masculino no grão de pólen). A polinização, geralmente realizada pelo vento (anemofilia), transporta o grão de pólen (contendo o gametófito masculino) até próximo ao óvulo (contendo o gametófito feminino), eliminando a necessidade de água para a fecundação.`,
      anatomy: `As gimnospermas são plantas vasculares lenhosas, na sua maioria árvores ou arbustos, com **tecidos vasculares** bem desenvolvidos (xilema e floema).
- **Raízes, Caule e Folhas:** Possuem raízes, caules e folhas verdadeiras. O caule geralmente apresenta crescimento secundário em espessura, formando madeira (xilema secundário). As folhas variam muito entre os grupos:
    - **Coníferas:** Geralmente folhas aciculadas (agulhas) ou escamiformes, muitas vezes perenes (não caem todas no inverno) e adaptadas a climas frios ou secos (cutícula espessa, estômatos rebaixados).
    - **Cicadáceas:** Folhas grandes, pinadas (semelhantes a frondes de samambaias ou folhas de palmeiras), geralmente rígidas.
    - **Ginkgo:** Folhas únicas em forma de leque (flabeladas), decíduas (caem no outono).
    - **Gnetófitos:** Folhas variadas, desde largas em *Gnetum* até escamiformes em *Ephedra*.
- **Estruturas Reprodutivas:** Não possuem flores verdadeiras. As estruturas reprodutivas são geralmente agrupadas em **estróbilos** (cones). Tipicamente, existem estróbilos masculinos (menores, produzem pólen) e estróbilos femininos (maiores, contêm os óvulos que se desenvolverão em sementes). Nas coníferas, o estróbilo feminino é a pinha.
- **Semente:** A principal característica é a semente, que consiste em:
    - **Embrião (2n):** O futuro esporófito.
    - **Tecido Nutritivo:** Geralmente o gametófito feminino (n) remanescente, que nutre o embrião.
    - **Casca (Tegumento):** Derivada de tecidos do esporófito materno (2n), protege o embrião.
A semente fica exposta sobre as escamas do estróbilo feminino, daí o nome "semente nua".`,
      reproduction: `O ciclo de vida é dominado pelo **esporófito (2n)**. Os **gametófitos (n)** são microscópicos e dependentes do esporófito. A reprodução é **independente da água** para a fecundação.
1.  **Produção de Esporos (Heterosporia):** Todas as gimnospermas são **heterosporadas**.
    - **Estróbilos Masculinos:** Contêm microsporângios que produzem micrósporos (n) por meiose. Cada micrósporo desenvolve-se no **grão de pólen**, que é o gametófito masculino imaturo.
    - **Estróbilos Femininos:** Contêm óvulos. Cada óvulo possui um megasporângio que produz um megásporo funcional (n) por meiose (os outros 3 degeneram). O megásporo desenvolve-se no **gametófito feminino**, que contém um ou mais arquegônios, cada um com uma oosfera.
2.  **Polinização:** O transporte do grão de pólen do estróbilo masculino até o óvulo no estróbilo feminino. Na maioria das gimnospermas, ocorre pelo **vento (anemofilia)**. Em algumas cicadáceas e gnetófitos, pode haver polinização por insetos.
3.  **Formação do Tubo Polínico e Fecundação:** Após a polinização, o grão de pólen germina, formando o **tubo polínico**, que cresce através do tecido do óvulo em direção ao arquegônio. O tubo polínico transporta os gametas masculinos (núcleos espermáticos) até a oosfera. A fecundação ocorre quando um núcleo espermático se funde com a oosfera, formando o **zigoto (2n)**. (Nota: Em Ginkgo e cicadáceas, os gametas masculinos são ainda flagelados, um traço ancestral, mas são liberados do tubo polínico já dentro do arquegônio).
4.  **Desenvolvimento da Semente:** O zigoto desenvolve-se no **embrião (2n)**. O gametófito feminino torna-se o **tecido nutritivo (endosperma primário, n)**. O tegumento do óvulo torna-se a **casca da semente (2n)**.
5.  **Dispersão da Semente:** A semente madura desprende-se do estróbilo e é dispersa (pelo vento, animais, etc.).
6.  **Germinação:** Sob condições favoráveis, a semente germina, e o embrião desenvolve-se em um novo esporófito, completando o ciclo.`,
      ecology: {
        distribution: 'Gimnospermas são encontradas em todo o mundo, mas são particularmente dominantes em **climas temperados e frios** do Hemisfério Norte, formando vastas florestas boreais (taiga), como as florestas de pinheiros e abetos. Muitas coníferas são bem adaptadas a condições de seca, frio e solos pobres. Cicadáceas são restritas a regiões tropicais e subtropicais. *Ginkgo biloba*, embora nativo da China, é amplamente cultivado em zonas temperadas. Gnetófitos têm distribuições variadas (*Ephedra* em desertos, *Gnetum* em trópicos, *Welwitschia* no deserto da Namíbia).',
        ecologicalFunctions: [
          '**Formação de Florestas:** Dominam ecossistemas inteiros, como a taiga, fornecendo habitat e alimento para muitos animais.',
          '**Produção Primária:** São importantes produtores primários, fixando grandes quantidades de carbono.',
          '**Ciclo de Nutrientes:** A decomposição lenta de suas folhas (agulhas) influencia o ciclo de nutrientes e a acidificação do solo em florestas boreais.',
          '**Proteção do Solo:** Suas raízes ajudam a estabilizar o solo e prevenir a erosão, especialmente em encostas.',
          '**Fonte de Alimento:** Sementes (como pinhões) são fontes importantes de alimento para aves e mamíferos.',
        ],
      },
      importance: `As gimnospermas têm enorme importância econômica e ecológica. As **coníferas** são a principal fonte mundial de **madeira** para construção, móveis e produção de papel e celulose. Também fornecem **resinas**, usadas na produção de vernizes, adesivos, terebintina e perfumes. O **pinhão**, semente de algumas espécies de pinheiros e araucárias, é um alimento importante em várias regiões.
Muitas gimnospermas são cultivadas como **árvores ornamentais** em parques e jardins (*Ginkgo*, pinheiros, ciprestes). *Ginkgo biloba* também é conhecido por suas propriedades medicinais (extratos usados para melhorar a circulação e a memória). Espécies de *Ephedra* são fonte da efedrina, um alcaloide usado em medicamentos descongestionantes e broncodilatadores.
Ecologicamente, as grandes florestas de coníferas são vitais para a regulação do clima global e abrigam uma biodiversidade específica adaptada a essas condições.`,
      curiosities: [
        'O grupo das gimnospermas inclui alguns dos organismos vivos mais antigos e maiores da Terra, como as sequoias gigantes (*Sequoiadendron giganteum*) e os pinheiros Bristlecone (*Pinus longaeva*), que podem viver milhares de anos.',
        '*Ginkgo biloba* é considerado um "fóssil vivo", pois é o único representante de uma linhagem que floresceu na Era Mesozoica e mudou muito pouco desde então.',
        '*Welwitschia mirabilis*, um gnetófito do deserto da Namíbia, possui apenas duas folhas que crescem continuamente ao longo de sua vida, que pode durar mais de mil anos.',
        'A polinização pelo vento (anemofilia) nas coníferas envolve a produção de quantidades massivas de pólen.',
        'Embora não tenham flores, as cores vibrantes de alguns estróbilos (como os estróbilos masculinos de algumas cicadáceas) podem atrair insetos.',
      ],
      quiz: [
        {
          question: 'Qual a principal característica que define as gimnospermas?',
          options: ['Presença de flores', 'Produção de frutos', 'Sementes nuas (não envolvidas por fruto)', 'Fase gametofítica dominante'],
          correctAnswer: 'Sementes nuas (não envolvidas por fruto)',
        },
        {
          question: 'Como ocorre predominantemente a polinização nas coníferas?',
          options: ['Por insetos', 'Pela água', 'Pelo vento', 'Por aves'],
          correctAnswer: 'Pelo vento',
        },
        {
          question: 'O pinhão, consumido como alimento, é qual parte da planta?',
          options: ['Fruto', 'Flor', 'Semente', 'Folha modificada'],
          correctAnswer: 'Semente',
        },
      ],
    },
  },

  // Angiospermas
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
    reproductionType: 'Sementes',
    waterForReproduction: false,
    dominantPhase: 'Esporófito',
    habitat: 'Diversos',
    details: {
      introduction: `As angiospermas, também conhecidas como plantas com flores, representam o grupo mais recente, diverso e ecologicamente dominante de plantas na Terra atualmente. Surgiram há cerca de 140 milhões de anos, no Cretáceo, e rapidamente se diversificaram, superando as gimnospermas em número de espécies e ocupando praticamente todos os habitats terrestres e muitos aquáticos. Estima-se que existam entre 250.000 a 400.000 espécies de angiospermas, variando desde pequenas ervas até árvores gigantescas.
As duas principais inovações evolutivas das angiospermas são a **flor** e o **fruto**. A flor é uma estrutura reprodutiva complexa que geralmente atrai polinizadores (insetos, aves, morcegos, etc.), tornando a polinização mais eficiente e direcionada do que a dependência do vento vista na maioria das gimnospermas. O fruto, que se desenvolve a partir do ovário da flor após a fecundação, envolve e protege a(s) semente(s) e frequentemente auxilia na sua dispersão por animais, vento ou água.
O ciclo de vida das angiospermas é caracterizado por um esporófito (2n) dominante e gametófitos (n) extremamente reduzidos, contidos dentro da flor. Uma característica única das angiospermas é a **dupla fecundação**, que leva à formação do zigoto (2n), que dará origem ao embrião, e do **endosperma (geralmente 3n)**, um tecido nutritivo que alimenta o embrião durante seu desenvolvimento.`,
      anatomy: `Angiospermas exibem uma vasta diversidade morfológica, mas compartilham características anatômicas fundamentais:
- **Tecidos Vasculares:** Possuem xilema e floema altamente eficientes. O xilema das angiospermas contém **elementos de vaso** (além de traqueídes), que permitem um transporte de água mais rápido. O floema contém **células crivadas** associadas a **células companheiras**, proporcionando um transporte de açúcares mais eficaz.
- **Raízes, Caule e Folhas:** Apresentam grande variedade de formas e adaptações nesses órgãos. As folhas, em particular, mostram uma imensa diversidade de formas, tamanhos e venulações.
- **Flor:** A estrutura reprodutiva definidora. Uma flor completa tipicamente consiste em quatro verticilos (conjuntos de peças florais inseridas em um receptáculo):
    - **Cálice:** Formado por sépalas (geralmente verdes, protegem o botão floral).
    - **Corola:** Formada por pétalas (geralmente coloridas e vistosas, atraem polinizadores).
    - **Androceu:** O conjunto de estames (parte masculina), cada estame com filete e antera (onde o pólen é produzido).
    - **Gineceu (ou Pistilo):** O conjunto de carpelos (parte feminina), geralmente fundidos para formar um ou mais pistilos. Cada pistilo consiste em estigma (receptivo ao pólen), estilete e ovário (que contém os óvulos).
- **Semente:** Contida dentro do fruto. Consiste em embrião (2n), endosperma (tecido nutritivo, geralmente 3n) e casca (derivada do óvulo, 2n).
- **Fruto:** Estrutura derivada do desenvolvimento do ovário (e às vezes outras partes da flor) após a fecundação. Protege as sementes e auxilia na dispersão. Apresenta enorme variedade de tipos (carnosos como bagas e drupas; secos como cápsulas, legumes, aquênios).`,
      reproduction: `O ciclo de vida é dominado pelo **esporófito (2n)**, com **gametófitos (n)** microscópicos e dependentes. A reprodução é **independente da água** para a fecundação e envolve **dupla fecundação**.
1.  **Produção de Esporos (Heterosporia):**
    - **Antera (Microsporângio):** Produz micrósporos (n) por meiose. Cada micrósporo desenvolve-se no **grão de pólen** (gametófito masculino imaturo, geralmente com duas células: célula do tubo e célula geradora).
    - **Ovário (contém Óvulos):** Dentro de cada óvulo, o megasporângio produz um megásporo funcional (n) por meiose. O megásporo desenvolve-se no **saco embrionário** (gametófito feminino), que tipicamente contém 7 células e 8 núcleos, incluindo a **oosfera** (gameta feminino) e a **célula central** (com dois núcleos polares).
2.  **Polinização:** Transferência do grão de pólen da antera para o estigma. Pode ocorrer por diversos vetores: vento (anemofilia), água (hidrofilia), mas mais comumente por **animais (zoofilia)**, especialmente insetos (entomofilia), aves (ornitofilia) e morcegos (quiropterofilia). As flores frequentemente possuem adaptações (cores, odores, néctar) para atrair polinizadores específicos (coevolução).
3.  **Germinação do Pólen e Dupla Fecundação:** O grão de pólen no estigma germina, formando o **tubo polínico**, que cresce através do estilete até o óvulo. A célula geradora no tubo polínico divide-se formando dois **núcleos espermáticos (gametas masculinos)**. O tubo polínico penetra no saco embrionário e libera os dois núcleos espermáticos:
    - **Primeira Fecundação:** Um núcleo espermático funde-se com a **oosfera**, formando o **zigoto (2n)**.
    - **Segunda Fecundação:** O outro núcleo espermático funde-se com a **célula central** (com seus dois núcleos polares, n+n), formando a **célula-mãe do endosperma (geralmente 3n)**. Este processo é a **dupla fecundação**, exclusiva das angiospermas.
4.  **Desenvolvimento Pós-fecundação:**
    - O **zigoto (2n)** desenvolve-se no **embrião (2n)**.
    - A **célula-mãe do endosperma (3n)** desenvolve-se no **endosperma**, tecido nutritivo.
    - O **óvulo** maduro torna-se a **semente**.
    - O **ovário** (e às vezes outras partes florais) desenvolve-se no **fruto**.
5.  **Dispersão:** O fruto auxilia na dispersão da(s) semente(s) por diversos mecanismos (zoocoria - animais, anemocoria - vento, hidrocoria - água, autocoria - dispersão própria).
6.  **Germinação:** A semente germina sob condições favoráveis, dando origem a um novo esporófito.`,
      ecology: {
        distribution: 'Angiospermas são o grupo de plantas mais cosmopolita, ocorrendo em **praticamente todos os ecossistemas terrestres**, desde desertos áridos e tundras geladas até florestas tropicais exuberantes, e também em muitos ambientes aquáticos (água doce e salgada). Sua incrível diversidade de formas e adaptações fisiológicas permitiu-lhes ocupar uma vasta gama de nichos ecológicos.',
        ecologicalFunctions: [
          '**Base da Cadeia Alimentar:** São os principais produtores primários na maioria dos ecossistemas terrestres, sustentando direta ou indiretamente a maior parte da vida animal.',
          '**Formação de Habitats:** Criam a estrutura física de muitos ecossistemas (florestas, campos, savanas), fornecendo abrigo e recursos para inúmeras outras espécies.',
          '**Ciclos Globais:** Desempenham papel crucial nos ciclos de carbono, água e nutrientes.',
          '**Interações Ecológicas:** Mantêm relações complexas e vitais com outras espécies, especialmente polinizadores e dispersores de sementes (coevolução).',
          '**Regulação Climática:** Influenciam o clima local e regional através da transpiração e do sombreamento.',
        ],
      },
      importance: `A importância das angiospermas para a humanidade e para a biosfera é imensurável. Elas são a fonte direta ou indireta da **maior parte da nossa alimentação** (grãos como arroz, trigo, milho; frutas; vegetais; legumes; óleos; açúcar). Fornecem **fibras** para vestuário e indústria (algodão, linho, juta), **madeira** para construção e combustível, **medicamentos** (muitos compostos farmacêuticos são derivados de plantas com flores), **óleos essenciais**, **corantes**, **bebidas** (café, chá, cacau) e inúmeros outros produtos.
Culturalmente, as flores têm grande valor **ornamental, estético e simbólico** em todas as sociedades humanas, sendo usadas em cerimônias, presentes e decoração. A agricultura, base da civilização humana, depende quase inteiramente do cultivo de angiospermas.
Ecologicamente, a diversidade das angiospermas sustenta a complexidade dos ecossistemas terrestres e a sobrevivência de incontáveis outras espécies, incluindo a nossa. A perda de diversidade de angiospermas devido a desmatamento, mudanças climáticas e outras atividades humanas representa uma grave ameaça à estabilidade ecológica global.`,
      curiosities: [
        'As angiospermas são divididas tradicionalmente em dois grandes grupos: Monocotiledôneas (ex: gramíneas, palmeiras, orquídeas - geralmente com um cotilédone na semente) e Eudicotiledôneas (ex: feijão, rosas, carvalhos - geralmente com dois cotilédones).',
        'A menor planta com flor do mundo é a *Wolffia*, um minúsculo organismo aquático flutuante.',
        'A maior flor do mundo pertence à *Rafflesia arnoldii*, uma planta parasita que pode atingir quase um metro de diâmetro e exala odor de carne podre para atrair moscas polinizadoras.',
        'Algumas orquídeas desenvolveram mecanismos de polinização extremamente especializados, mimetizando a aparência ou o odor de insetos fêmeas para atrair machos.',
        'A dupla fecundação garante que o tecido nutritivo (endosperma) só se desenvolva se a fecundação do óvulo ocorrer, economizando recursos da planta-mãe.',
      ],
      quiz: [
        {
          question: 'Quais são as duas principais inovações evolutivas das angiospermas?',
          options: ['Sementes e tecido vascular', 'Flores e frutos', 'Esporos e rizoides', 'Cutícula e estômatos'],
          correctAnswer: 'Flores e frutos',
        },
        {
          question: 'O que é a dupla fecundação, exclusiva das angiospermas?',
          options: [
            'Dois grãos de pólen fecundam o mesmo óvulo',
            'Um núcleo espermático fecunda a oosfera e o outro fecunda a célula central',
            'A formação de dois embriões na mesma semente',
            'A fecundação ocorrendo tanto no ovário quanto no estigma',
          ],
          correctAnswer: 'Um núcleo espermático fecunda a oosfera e o outro fecunda a célula central',
        },
        {
          question: 'De qual parte da flor o fruto geralmente se desenvolve?',
          options: ['Pétala', 'Sépala', 'Ovário', 'Estame'],
          correctAnswer: 'Ovário',
        },
      ],
    },
  },
];
