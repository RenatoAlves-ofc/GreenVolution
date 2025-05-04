
import type { PlantGroupData } from '@/types/plant-group-types';

// Helper function to make adding formatting easier (optional, but keeps data cleaner)
// You can directly add the markdown-like syntax in the strings as well.
const format = {
  bold: (text: string) => `**${text}**`,
  italic: (text: string) => `*${text}*`,
  underline: (text: string) => `__${text}__`, // Use double underscore for underline
};


export const plantGroupsData: PlantGroupData[] = [
  // Briófitas
  {
    id: 'briofitas',
    commonName: 'Briófitas',
    scientificName: 'Bryophyta sensu lato (incluindo Bryophyta s.s., Marchantiophyta, Anthocerotophyta)',
    description: `Pequenas plantas ${format.bold('avasculares')}, ${format.bold('pioneiras')} na colonização terrestre. Incluem ${format.italic('musgos, hepáticas e antóceros')}.`,
    image: 'https://i.ibb.co/1GHg2kQ7/image1-0.png', // Updated image URL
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
      introduction: `As briófitas (do grego ${format.italic('bryon')}, musgo, e ${format.italic('phyton')}, planta) são um grupo diversificado de plantas terrestres relativamente simples, consideradas as ${format.bold('pioneiras')} na conquista do ambiente terrestre pelas plantas, um evento crucial que ocorreu há cerca de 470 milhões de anos, no período ${format.italic('Ordoviciano')}. Elas representam uma ${format.underline('transição evolutiva fundamental')} da vida predominantemente aquática (algas verdes ancestrais) para a terrestre, embora ainda mantenham uma forte dependência da água, especialmente para a reprodução sexuada. Este grupo informal ('sensu lato') engloba três filos principais: Bryophyta (${format.italic('musgos verdadeiros')}), Marchantiophyta (${format.italic('hepáticas')}) e Anthocerotophyta (${format.italic('antóceros')}).

Caracterizam-se fundamentalmente pela ${format.bold('ausência de tecidos vasculares verdadeiros')} (xilema e floema) lignificados, o que restringe seu tamanho – a maioria das espécies tem apenas alguns centímetros de altura. O transporte de água e nutrientes ocorre de forma mais lenta, principalmente por difusão, osmose e capilaridade. O ciclo de vida das briófitas é marcado pela ${format.bold('alternância de gerações heteromórfica')}, com uma fase ${format.bold('gametofítica (haploide, n)')} ${format.underline('dominante')}, fotossintetizante e de vida livre, que constitui a planta verde que geralmente vemos. A fase ${format.bold('esporofítica (diploide, 2n)')} é geralmente menor, efêmera e ${format.underline('nutricionalmente dependente')} (parcial ou totalmente) do gametófito.

Ecologicamente, as briófitas desempenham papéis vitais em muitos ecossistemas. São frequentemente as ${format.bold('primeiras colonizadoras')} de substratos nus (rochas, solo exposto), iniciando a sucessão ecológica primária. Atuam como ${format.italic('esponjas')} naturais, retendo grandes volumes de água, o que ajuda a regular o fluxo hídrico, prevenir a erosão e manter a umidade do microambiente. São também importantes na ciclagem de nutrientes e servem como ${format.underline('bioindicadoras')} da qualidade do ar e da água.`,
      anatomy: `A estrutura corporal das briófitas (o ${format.bold('gametófito')}) é relativamente simples em comparação com as plantas vasculares, não possuindo raízes, caules e folhas verdadeiras (órgãos definidos pela presença de tecido vascular). Em vez disso, apresentam estruturas análogas:
- ${format.bold('Rizoides:')} Filamentos uni ou multicelulares que ancoram a planta ao substrato (solo, rocha, tronco). Sua principal função é a ${format.underline('fixação')}, tendo um papel secundário ou nulo na absorção de água e nutrientes, que ocorre majoritariamente pela superfície do corpo da planta.
- ${format.bold('Cauloide (nos musgos e hepáticas folhosas):')} Eixo semelhante a um caule, que serve de suporte para as estruturas fotossintetizantes.
- ${format.bold('Filoides (nos musgos e hepáticas folhosas):')} Estruturas laminares semelhantes a folhas, geralmente com apenas uma camada de células (exceto na nervura central, quando presente em alguns musgos). São os principais locais de fotossíntese.
- ${format.bold('Talo (nas hepáticas talosas e antóceros):')} Corpo achatado e não diferenciado em cauloide e filoides, que se fixa ao substrato por rizoides.

A ${format.bold('ausência de tecido vascular lignificado')} (xilema e floema) limita o transporte eficiente de água a longas distâncias e a sustentação mecânica, restringindo o tamanho das briófitas. Algumas espécies possuem células especializadas para condução – ${format.italic('hidroides')} (água) e ${format.italic('leptoides')} (açúcares) – análogas ao xilema e floema, mas que não constituem um verdadeiro sistema vascular. A ${format.underline('cutícula')} (camada cerosa protetora) é geralmente fina ou ausente, facilitando a absorção de água pela superfície, mas também tornando-as vulneráveis à desidratação.`,
      reproduction: `O ciclo de vida das briófitas é um exemplo clássico de ${format.bold('alternância de gerações heteromórfica')} com ${format.underline('dominância gametofítica')}.
1.  ${format.bold('Gametófito (n):')} É a planta verde visível e duradoura. Produz gametas em estruturas multicelulares chamadas ${format.italic('gametângios')}:
    *   ${format.bold('Anterídios:')} Produzem numerosos ${format.bold('anterozoides')} (gametas masculinos) biflagelados e móveis.
    *   ${format.bold('Arquegônios:')} Estruturas em forma de garrafa, cada uma contendo uma única ${format.bold('oosfera')} (gameta feminino) imóvel na base.
2.  ${format.bold('Fecundação (')}${format.italic('Oogamia')}${format.bold('):')} Este processo é ${format.underline('dependente da água')}. Os anterozoides liberados nadam em uma película de água (chuva, orvalho) até o arquegônio, atraídos quimicamente. Um anterozoide fecunda a oosfera.
3.  ${format.bold('Zigoto (2n):')} A célula diploide resultante da fecundação.
4.  ${format.bold('Desenvolvimento do Esporófito (2n):')} O zigoto se desenvolve ${format.italic('dentro')} do arquegônio, formando o esporófito. O esporófito permanece ${format.bold('ligado e dependente nutricionalmente do gametófito')} ao longo de sua vida. Um esporófito típico de musgo consiste em:
    *   ${format.bold('Pé:')} Estrutura basal que absorve nutrientes do gametófito.
    *   ${format.bold('Haste (')}${format.italic('Seta')}${format.bold('):')} Estrutura alongada que eleva a cápsula.
    *   ${format.bold('Cápsula (')}${format.italic('Esporângio')}${format.bold('):')} Estrutura terminal onde ocorre a meiose.
5.  ${format.bold('Meiose e Produção de Esporos (n):')} Dentro da cápsula, células diploides sofrem meiose para produzir numerosos ${format.bold('esporos')} haploides.
6.  ${format.bold('Dispersão dos Esporos:')} A cápsula madura geralmente se abre por mecanismos específicos (como o ${format.italic('peristômio')} nos musgos), liberando os esporos, que são dispersos principalmente pelo vento.
7.  ${format.bold('Germinação do Esporo:')} Em condições favoráveis de umidade e luz, o esporo germina formando um ${format.bold('protonema')} – uma estrutura filamentosa (nos musgos) ou talosa (em algumas hepáticas) inicial.
8.  ${format.bold('Formação do Novo Gametófito:')} O protonema desenvolve gemas que crescem e originam novos gametófitos adultos, fechando o ciclo.

As briófitas também se reproduzem assexuadamente por ${format.bold('fragmentação')} (pedaços do gametófito originam novas plantas) ou através de estruturas especializadas como ${format.bold('propágulos')} ou ${format.bold('gemas')} (pequenos agrupamentos de células que se desprendem e formam novas plantas).`,
      ecology: {
        distribution: `Briófitas são ${format.underline('cosmopolitas')}, encontradas desde regiões polares até desertos e trópicos, mas sua maior diversidade e abundância ocorrem em ${format.bold('ambientes terrestres úmidos e sombreados')}. São comuns em florestas temperadas e tropicais (no solo, sobre rochas – ${format.italic('rupícolas')}, ou sobre troncos e folhas de outras plantas – ${format.italic('epífitas')}), margens de rios e lagos, pântanos e áreas montanhosas com neblina frequente. Sua dependência da água para a fecundação e a estrutura delicada limitam sua presença em locais excessivamente secos ou com alta exposição solar, embora algumas espécies tenham desenvolvido notáveis adaptações à dessecação (${format.bold('poiquiloidria')} – capacidade de secar completamente e reidratar).`,
        ecologicalFunctions: [
          `${format.bold('Pioneirismo e Sucessão Primária:')} São frequentemente os ${format.underline('primeiros organismos fotossintetizantes')} a colonizar substratos inóspitos como rochas vulcânicas, dunas de areia e solo exposto após perturbações (incêndios, deslizamentos), iniciando o processo de formação do solo e facilitando o estabelecimento de outras plantas.`,
          `${format.bold('Formação e Conservação do Solo:')} Contribuem para o ${format.italic('intemperismo')} (decomposição) de rochas através da liberação de ácidos fracos e acumulam matéria orgânica, formando as camadas iniciais do solo. Seus tapetes densos ajudam a estabilizar o solo e prevenir a erosão causada pela chuva e pelo vento.`,
          `${format.bold('Regulação Hídrica:')} Possuem ${format.underline('alta capacidade de absorver e reter água')} (especialmente os musgos ${format.italic('Sphagnum')}), funcionando como esponjas que mitigam inundações, mantêm a umidade do solo em períodos secos e contribuem para a umidade atmosférica local.`,
          `${format.bold('Ciclagem de Nutrientes:')} Capturam nutrientes dissolvidos na água da chuva e na poeira atmosférica, incorporando-os ao ecossistema. A simbiose de antóceros com cianobactérias contribui para a fixação de nitrogênio atmosférico.`,
          `${format.bold('Criação de Microhabitats:')} Seus tapetes e tufos criam microambientes úmidos e protegidos do sol e do vento, que servem de habitat, refúgio e fonte de alimento para uma vasta gama de micro e macroinvertebrados (${format.italic('tardígrados')}, ácaros, colêmbolos, insetos, anelídeos) e outros microrganismos.`,
          `${format.bold('Bioindicadores:')} Muitas espécies são ${format.underline('sensíveis a poluentes')} atmosféricos (dióxido de enxofre, metais pesados, chuva ácida) e alterações na qualidade da água, sendo valiosos indicadores da saúde ambiental.`,
        ],
      },
      importance: `As briófitas, apesar de seu pequeno porte, possuem significativa importância ecológica e, em menor grau, econômica e cultural. Seu papel como ${format.bold('organismos pioneiros')} e na ${format.bold('regulação hídrica e formação do solo')} é fundamental para a manutenção de muitos ecossistemas.
Historicamente, o musgo do gênero ${format.italic('Sphagnum')} (musgo-de-turfeira) teve grande importância. Suas propriedades altamente ${format.underline('absorventes')} (até 20x seu peso seco em água) e ${format.underline('anti-sépticas')} (devido ao pH ácido e compostos fenólicos) levaram ao seu uso como ${format.bold('material de curativo')} em feridas, especialmente durante a Primeira Guerra Mundial. A ${format.bold('turfa')}, formada pela decomposição parcial e compactação de ${format.italic('Sphagnum')} em pântanos (turfeiras), é explorada como ${format.bold('combustível')} em alguns países (Irlanda, Finlândia) e amplamente utilizada na ${format.bold('horticultura')} como condicionador de solo e substrato para mudas, devido à sua capacidade de retenção de água e aeração (embora sua extração levante preocupações ambientais pela destruição de habitats e liberação de carbono).
Culturalmente, musgos são frequentemente usados em ${format.bold('arranjos florais (')}${format.italic('ikebana')}${format.bold('), presépios, terrários e modelismo')} para criar paisagens em miniatura. Em algumas culturas, podem simbolizar humildade, paciência, resiliência e conexão com o antigo ou o natural. Seu estudo científico é crucial para entender a evolução das plantas terrestres e as adaptações à vida fora da água.`,
      curiosities: [
        `${format.bold('Poiquiloidria:')} Muitas briófitas podem sobreviver à ${format.underline('desidratação quase completa')}, entrando em estado de dormência e retomando suas funções vitais rapidamente (em minutos ou horas) após a reidratação.`,
        `${format.bold('Capacidade de Absorção:')} Os musgos do gênero ${format.italic('Sphagnum')} possuem células especializadas (${format.italic('hialocistos')}) que lhes permitem absorver e reter volumes de água que podem exceder ${format.underline('20 vezes')} o seu peso seco.`,
        `${format.bold('Diversidade de Habitats:')} Embora prefiram locais úmidos, existem briófitas adaptadas a desertos, fontes termais, rochas expostas ao sol e até mesmo ambientes antárticos.`,
        `${format.bold('Simbiose com Cianobactérias:')} Os antóceros formam uma simbiose única com cianobactérias do gênero ${format.italic('Nostoc')}, que vivem em cavidades no talo e ${format.bold('fixam nitrogênio atmosférico')}, beneficiando a planta.`,
        `${format.bold('Gigantes em Miniatura:')} A maior briófita conhecida é ${format.italic('Dawsonia superba')}, um musgo da Australásia que pode formar tufos com mais de ${format.underline('50 cm')} de altura, um tamanho notável para uma planta avascular.`,
        `${format.bold('Reprodução Explosiva:')} Algumas hepáticas do gênero ${format.italic('Marchantia')} possuem estruturas em forma de taça (${format.italic('conceptáculos')}) que contêm gemas; gotas de chuva que caem nessas taças podem dispersar as gemas por vários metros.`,
      ],
      quiz: [
        {
          question: 'Qual é a fase dominante e fotossintetizante no ciclo de vida das briófitas?',
          options: ['Esporófito (2n)', 'Gametófito (n)', 'Protonema (n)', 'Zigoto (2n)'],
          correctAnswer: 'Gametófito (n)',
          explanation: `Nas briófitas, a planta verde que vemos é o ${format.bold('gametófito')} (haploide), responsável pela fotossíntese e produção de gametas. O ${format.italic('esporófito')} (diploide) é menor e dependente dele.`,
        },
        {
          question: 'Qual estrutura é primariamente responsável pela fixação da briófita ao substrato, mas tem pouca função na absorção de água?',
          options: ['Raiz verdadeira', 'Rizoide', 'Cauloide', 'Filoide'],
          correctAnswer: 'Rizoide',
          explanation: `${format.underline('Rizoides')} são filamentos que ancoram a briófita, mas a absorção de água ocorre principalmente pela ${format.underline('superfície da planta')}, diferentemente das ${format.italic('raízes verdadeiras')} das plantas vasculares.`,
        },
        {
          question: 'A reprodução sexuada das briófitas depende crucialmente de qual fator ambiental para que o gameta masculino alcance o feminino?',
          options: ['Vento forte', 'Insetos polinizadores', 'Presença de água líquida', 'Luz solar direta'],
          correctAnswer: 'Presença de água líquida',
          explanation: `Os ${format.bold('anterozoides')} (gametas masculinos) das briófitas são flagelados e precisam ${format.underline('nadar em uma película de água')} (chuva, orvalho) para chegar até a ${format.italic('oosfera')} (gameta feminino) no ${format.italic('arquegônio')}.`,
        },
      ],
    },
  },

  // Pteridófitas
  {
    id: 'pteridofitas',
    commonName: 'Pteridófitas',
    scientificName: 'Pteridophyta / Monilophyta (samambaias e cavalinhas) e Lycopodiophyta (licopódios)',
    description: `Primeiras plantas ${format.bold('vasculares')}, permitindo maior porte. Incluem ${format.italic('samambaias, avencas, cavalinhas e licopódios')}.`,
    image: 'https://i.ibb.co/jZgXWMDm/image1-0-1.png', // Updated image URL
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
      introduction: `As pteridófitas (do grego ${format.italic('pteris')}, feto/samambaia, e ${format.italic('phyton')}, planta) representam um avanço evolutivo crucial na história das plantas terrestres: foram os primeiros grupos a desenvolver um ${format.bold('sistema vascular verdadeiro')}, composto por xilema e floema ${format.underline('lignificados')}. Essa inovação, surgida há cerca de 425 milhões de anos (${format.italic('Siluriano')}), revolucionou a vida vegetal, permitindo um transporte eficiente de água e nutrientes a longas distâncias e fornecendo sustentação mecânica. Isso possibilitou que as plantas atingissem tamanhos muito maiores que as briófitas e conquistassem uma variedade mais ampla de ambientes terrestres. O grupo das pteridófitas, em sentido amplo, inclui as conhecidas ${format.bold('samambaias (ou fetos)')} e ${format.bold('cavalinhas')} (${format.italic('Filo Monilophyta')}), além dos ${format.bold('licopódios')} e ${format.bold('selaginelas')} (${format.italic('Filo Lycopodiophyta')}).

Apesar do desenvolvimento vascular, as pteridófitas ainda compartilham uma característica ancestral com as briófitas: a ${format.underline('dependência da água para a fecundação')}. Seus gametas masculinos (${format.italic('anterozoides')}) são flagelados e necessitam de um meio aquoso para nadar até o gameta feminino (${format.italic('oosfera')}). Contudo, diferentemente das briófitas, o ciclo de vida das pteridófitas é caracterizado pela ${format.underline('dominância da fase esporofítica (diploide, 2n)')}. A planta vascular, com raízes, caule e folhas (a samambaia que vemos, por exemplo), é o esporófito. O ${format.bold('gametófito (haploide, n)')}, chamado ${format.bold('protalo')}, é geralmente pequeno, de vida livre (independente do esporófito), frequentemente fotossintetizante, mas de ${format.underline('curta duração')}.

As pteridófitas tiveram seu apogeu durante o período ${format.bold('Carbonífero')} (360-300 milhões de anos atrás), quando samambaias e licopódios arbóreos formavam vastas florestas pantanosas. Os restos fossilizados dessas florestas deram origem aos grandes depósitos de ${format.underline('carvão mineral')} explorados hoje. Atualmente, as pteridófitas continuam sendo um grupo diverso (cerca de 12.000 espécies), com importante papel ecológico, especialmente em florestas tropicais e temperadas úmidas.`,
      anatomy: `A característica anatômica definidora das pteridófitas é a presença de ${format.bold('tecidos vasculares')} organizados em um sistema contínuo por toda a planta:
- ${format.bold('Xilema:')} Conduz água e sais minerais das raízes para as partes aéreas. Contém ${format.bold('traqueídes')} (células condutoras mais primitivas) e, crucialmente, suas paredes são reforçadas com ${format.bold('lignina')}, um polímero complexo que confere rigidez e sustentação mecânica, permitindo o crescimento em altura.
- ${format.bold('Floema:')} Conduz os açúcares produzidos na fotossíntese (${format.italic('seiva elaborada')}) das folhas para as outras partes da planta onde são necessários (raízes, caule, folhas jovens).

Essa organização vascular permite o desenvolvimento de ${format.bold('órgãos verdadeiros')}:
- ${format.bold('Raízes:')} Geralmente fibrosas, originadas do caule. São responsáveis pela absorção de água e nutrientes do solo e pela ancoragem da planta.
- ${format.bold('Caule:')} Frequentemente subterrâneo e horizontal, chamado ${format.bold('rizoma')}, do qual partem as raízes e as folhas. O rizoma também pode armazenar reservas nutritivas. Em algumas espécies (samambaias arbóreas, cavalinhas), o caule pode ser ereto.
- ${format.bold('Folhas:')} São os principais órgãos fotossintetizantes. Nas samambaias (${format.italic('Monilophyta')}), as folhas são tipicamente grandes e complexas, chamadas ${format.bold('frondes')}, e são consideradas ${format.bold('megafilos')} (evolutivamente originadas de sistemas de ramos achatados e fundidos, com sistema vascular ramificado). As frondes frequentemente apresentam divisões (${format.italic('pinas')}, ${format.italic('pínulas')}). As folhas jovens de muitas samambaias desenvolvem-se enroladas em uma estrutura característica chamada ${format.bold('báculo')} ou ${format.italic('circinação vernal')}. Nos licopódios (${format.italic('Lycopodiophyta')}), as folhas são geralmente pequenas, simples e com uma única nervura, chamadas ${format.bold('microfilos')} (origem evolutiva diferente dos megafilos).

Na face inferior das frondes férteis das samambaias, ou em estruturas especializadas (${format.italic('esporofilos')}), localizam-se os ${format.bold('esporângios')} (estruturas que produzem esporos), frequentemente agrupados em conjuntos chamados ${format.bold('soros')}. A forma e disposição dos soros são importantes características taxonômicas.`,
      reproduction: `O ciclo de vida das pteridófitas é uma ${format.bold('alternância de gerações heteromórfica')} com ${format.underline('dominância esporofítica')}.
1.  ${format.bold('Esporófito (2n):')} É a planta vascular visível (samambaia, cavalinha, licopódio), duradoura e fotossintetizante. Produz esporos por meiose.
2.  ${format.bold('Produção de Esporos (n):')} A meiose ocorre dentro dos ${format.bold('esporângios')}. Os esporângios estão localizados:
    *   Nos ${format.bold('soros')} na face inferior das frondes (maioria das samambaias).
    *   Em ${format.bold('estróbilos')} (cones) nas cavalinhas e licopódios.
    *   A maioria das pteridófitas é ${format.bold('isosporada')}: produz um único tipo de esporo que origina um gametófito bissexuado (com anterídios e arquegônios).
    *   Algumas (como ${format.italic('Selaginella')} e ${format.italic('Isoetes')}, e samambaias aquáticas) são ${format.underline('heterosporadas')}: produzem ${format.bold('micrósporos')} (originam gametófitos masculinos) e ${format.bold('megásporos')} (originam gametófitos femininos). A ${format.underline('heterosporia')} é um passo evolutivo importante em direção à semente.
3.  ${format.bold('Dispersão e Germinação dos Esporos:')} Os esporos são liberados e dispersos (geralmente pelo vento). Ao encontrar condições favoráveis (umidade, luz adequada), germinam.
4.  ${format.bold('Desenvolvimento do Gametófito (')}${format.bold('Protalo')}${format.bold(') (n):')} O esporo germinado desenvolve-se no ${format.bold('protalo')}. Nos grupos isosporados, o protalo é geralmente pequeno (milímetros a poucos centímetros), em forma de coração, verde (fotossintetizante) e de ${format.underline('vida livre')}, fixando-se ao substrato por rizoides. Nos heterosporados, os gametófitos são muito reduzidos e desenvolvem-se dentro da parede do esporo.
5.  ${format.bold('Produção de Gametas:')} O protalo (nos isosporados) ou os gametófitos separados (nos heterosporados) produzem gametas em gametângios:
    *   ${format.bold('Anterídios:')} Produzem ${format.bold('anterozoides')} flagelados e móveis.
    *   ${format.bold('Arquegônios:')} Produzem uma ${format.bold('oosfera')} imóvel.
6.  ${format.bold('Fecundação (')}${format.italic('Oogamia')}${format.bold('):')} Assim como nas briófitas, a fecundação é ${format.underline('dependente da água')}. Os anterozoides nadam até o arquegônio para fecundar a oosfera.
7.  ${format.bold('Formação do Zigoto (2n) e Esporófito Jovem:')} O zigoto se desenvolve, ainda ligado ao protalo, formando um ${format.bold('esporófito jovem')}. Inicialmente, o esporófito depende do gametófito para nutrição, mas logo desenvolve suas próprias raízes e folhas, tornando-se independente. O protalo geralmente degenera após o estabelecimento do esporófito.
8.  ${format.bold('Desenvolvimento do Esporófito Maduro:')} O esporófito jovem cresce e torna-se a planta vascular dominante, completando o ciclo.

A ${format.bold('reprodução assexuada (vegetativa)')} também é comum, principalmente através da fragmentação e crescimento do rizoma, ou pela formação de brotos nas folhas ou raízes em algumas espécies.`,
      ecology: {
        distribution: `Pteridófitas são encontradas em uma ampla variedade de habitats globalmente, desde regiões árticas até tropicais, mas atingem sua maior diversidade e biomassa em ${format.bold('florestas tropicais e temperadas úmidas e sombreadas')}. Muitas samambaias são componentes importantes do ${format.bold('sub-bosque')} florestal. Um número significativo de espécies é ${format.bold('epífita')} (crescem sobre troncos e galhos de árvores, sem parasitá-las) ou ${format.bold('rupícola')} (crescem sobre rochas). Existem também espécies ${format.underline('aquáticas')} (flutuantes como ${format.italic('Salvinia')} e ${format.italic('Azolla')}, ou submersas como ${format.italic('Isoetes')}) e algumas adaptadas a ambientes mais secos ou expostos, embora a dependência de água para a fecundação limite sua presença em desertos extremos.`,
        ecologicalFunctions: [
          `${format.bold('Cobertura do Solo e Sub-bosque:')} Em florestas, samambaias podem formar densas coberturas no solo ou estratos intermediários, influenciando a disponibilidade de luz, a umidade do solo e prevenindo a erosão.`,
          `${format.bold('Habitat e Recurso Alimentar:')} Suas frondes, rizomas e esporos servem como habitat, refúgio e fonte de alimento para diversos animais, incluindo insetos, aracnídeos, anfíbios, répteis e alguns mamíferos.`,
          `${format.bold('Sucessão Ecológica:')} Algumas espécies, como a samambaia ${format.italic('Pteridium aquilinum')}, são ${format.underline('pioneiras agressivas')} em áreas perturbadas (clareiras, áreas queimadas), podendo dominar a vegetação inicial.`,
          `${format.bold('Formação de Carvão (Histórico):')} As extensas florestas de licopódios e samambaias arbóreas do período ${format.bold('Carbonífero')} foram fundamentais na formação dos depósitos de ${format.underline('carvão mineral')}, um importante registro do sequestro de carbono atmosférico no passado geológico.`,
          `${format.bold('Fixação de Nitrogênio (Simbiontes):')} Samambaias aquáticas do gênero ${format.italic('Azolla')} mantêm uma ${format.underline('simbiose mutualística')} com cianobactérias fixadoras de nitrogênio (${format.italic('Anabaena azollae')}) em cavidades foliares. Essa associação é ecologicamente significativa, especialmente em ambientes aquáticos pobres em nitrogênio, e é utilizada como biofertilizante em plantações de arroz na Ásia.`,
        ],
      },
      importance: `As pteridófitas possuem importância ecológica, econômica e cultural. Ecologicamente, são componentes integrais da ${format.bold('biodiversidade')}, especialmente em ecossistemas florestais úmidos, contribuindo para a estrutura e função desses ambientes.
Economicamente, a maior importância reside no uso de muitas espécies de ${format.bold('samambaias, avencas e licopódios como plantas ornamentais')}, cultivadas em vasos, jardins e interiores devido à beleza e variedade de suas folhagens. Algumas espécies têm usos específicos:
- ${format.bold('Alimento:')} Os brotos jovens enrolados (${format.italic('báculos')}) de algumas samambaias, como ${format.italic('Matteuccia struthiopteris')} (${format.italic('fiddleheads')}), são consumidos como vegetais em certas regiões.
- ${format.bold('Usos Tradicionais:')} Espécies de ${format.italic('Equisetum')} (cavalinhas), ricas em sílica, foram usadas historicamente para polir metais e madeira ("canas-de-arear") e na medicina popular como diuréticos, remineralizantes ou para problemas renais (com cautela devido a potenciais toxicidades). Extratos de algumas samambaias também são investigados por propriedades medicinais.
- ${format.bold('Substrato (Histórico e Problemático):')} O ${format.bold('xaxim')}, substrato fibroso extraído do caule de samambaias arbóreas como ${format.italic('Dicksonia sellowiana')}, foi intensamente explorado para jardinagem, levando essas espécies à ${format.underline('ameaça de extinção')}. Seu uso é hoje proibido ou fortemente regulamentado no Brasil e outros países, sendo substituído por alternativas sustentáveis como fibra de coco.
Cientificamente, o estudo das pteridófitas é fundamental para compreender a ${format.bold('evolução das plantas vasculares')}, as origens dos órgãos (raízes, folhas), os ciclos de vida e a transição para a reprodução por sementes.`,
      curiosities: [
        `${format.bold('Idade das Samambaias:')} O período ${format.bold('Carbonífero')} (cerca de 360-300 milhões de anos atrás) é frequentemente chamado de "${format.underline('Idade das Samambaias')}" devido à dominância de pteridófitas arbóreas que formavam vastas florestas pantanosas.`,
        `${format.bold('Megafilos vs. Microfilos:')} As folhas grandes e complexas das samambaias (${format.italic('frondes')}) são ${format.bold('megafilos')}, que evoluíram a partir de sistemas de ramos laterais. As folhas pequenas e simples dos licopódios são ${format.bold('microfilos')}, com uma origem evolutiva distinta e mais simples (provavelmente de excrescências do caule que se vascularizaram).`,
        `${format.bold('Recorde Cromossômico:')} A samambaia ${format.italic('Ophioglossum reticulatum')} detém o recorde de ${format.underline('maior número de cromossomos')} conhecido em um organismo vivo, com mais de ${format.bold('1260')} cromossomos (em contraste com os 46 humanos).`,
        `${format.bold('Diversidade de Soros:')} A forma, tamanho, posição e proteção (presença ou ausência de uma membrana chamada ${format.italic('indúsio')}) dos soros (agrupamentos de esporângios) são características importantes usadas na identificação de espécies de samambaias.`,
        `${format.bold('Fósseis Vivos:')} Grupos como ${format.italic('Equisetum')} (cavalinhas) e ${format.italic('Psilotum')} mudaram relativamente pouco em milhões de anos, sendo considerados "${format.underline('fósseis vivos')}".`,
        `${format.bold('Samambaias Ressurreição:')} Algumas espécies de ${format.italic('Selaginella')} e samambaias (como ${format.italic('Pleopeltis polypodioides')}) que vivem em ambientes secos podem desidratar completamente, parecendo mortas, e ${format.underline('ressuscitar')} rapidamente após a chuva.`,
      ],
      quiz: [
        {
          question: 'Qual foi a principal inovação evolutiva que permitiu às pteridófitas crescerem mais e colonizarem mais ambientes que as briófitas?',
          options: ['Produção de sementes', 'Presença de flores e frutos', 'Desenvolvimento de tecido vascular (xilema e floema) lignificado', 'Fase gametofítica dominante'],
          correctAnswer: 'Desenvolvimento de tecido vascular (xilema e floema) lignificado',
          explanation: `O ${format.bold('tecido vascular')} permitiu transporte eficiente de água e sustentação mecânica, possibilitando maior porte e independência parcial do substrato úmido.`,
        },
        {
          question: 'Como é chamado o gametófito (fase haploide) das samambaias, que é geralmente pequeno e de vida livre?',
          options: ['Rizoma', 'Báculo', 'Protalo', 'Esporângio'],
          correctAnswer: 'Protalo',
          explanation: `O ${format.bold('protalo')} é a estrutura haploide que se desenvolve a partir do esporo e produz os gametas (anterozoides e oosfera).`,
        },
        {
          question: 'Os soros, frequentemente encontrados na face inferior das frondes de samambaias, são agrupamentos de quê?',
          options: ['Gametas masculinos (anterozoides)', 'Sementes imaturas', 'Esporângios (que produzem esporos)', 'Rizoides para fixação'],
          correctAnswer: 'Esporângios (que produzem esporos)',
          explanation: `Os ${format.bold('esporângios')} são as estruturas onde ocorre a meiose para formar os esporos haploides, e eles geralmente se agrupam formando os ${format.italic('soros')}.`,
        },
      ],
    },
  },

  // Gimnospermas
  {
    id: 'gimnospermas',
    commonName: 'Gimnospermas',
    scientificName: 'Gymnospermae (incluindo Pinophyta, Cycadophyta, Ginkgophyta, Gnetophyta)',
    description: `Plantas vasculares com ${format.bold('sementes "nuas"')} (não protegidas por fruto). Incluem ${format.italic('pinheiros, cicadáceas, ginkgo e gnetófitos')}.`,
    image: 'https://i.ibb.co/whBVVKKd/image1-0-2.png', // Updated image URL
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
      introduction: `As gimnospermas (do grego ${format.italic('gymnos')}, nu, e ${format.italic('sperma')}, semente) representam um grupo de plantas vasculares que marcou outra grande transição evolutiva: a ${format.underline('conquista definitiva do ambiente terrestre')} através da ${format.underline('invenção da semente')}. Surgidas há aproximadamente 360 milhões de anos (final do ${format.italic('Devoniano')}), elas desenvolveram a ${format.bold('semente')} como uma unidade de dispersão e proteção para o embrião, e o ${format.bold('grão de pólen')} como veículo para o gameta masculino, eliminando a necessidade de água líquida para a fecundação. O termo "${format.underline('semente nua')}" refere-se ao fato de que seus óvulos, e consequentemente as sementes que deles se originam, não são envolvidos por um ovário protetor (que nas angiospermas se desenvolve no fruto). As sementes ficam expostas sobre estruturas como as escamas dos ${format.italic('estróbilos')} (cones ou pinhas).

Este grupo antigo e diversificado inclui quatro filos principais existentes: ${format.bold('Pinophyta (coníferas)')}, de longe o maior e mais conhecido (${format.italic('pinheiros, abetos, sequoias, ciprestes, araucárias')}); ${format.bold('Cycadophyta (cicadáceas)')}, plantas com aparência de palmeiras ou samambaias arbóreas, mais comuns em regiões tropicais e subtropicais; ${format.bold('Ginkgophyta')}, representado hoje por uma única espécie, ${format.italic('Ginkgo biloba')}; e ${format.bold('Gnetophyta')}, um grupo enigmático com três gêneros distintos (${format.italic('Gnetum')}, ${format.italic('Ephedra')}, ${format.italic('Welwitschia')}) que possuem algumas características convergentes com as angiospermas. As gimnospermas foram as plantas terrestres ${format.underline('dominantes')} durante a Era Mesozoica (a "${format.underline('Idade dos Répteis')}" ou "${format.underline('Idade das Gimnospermas')}").

O ciclo de vida das gimnospermas é fortemente ${format.bold('dominado pela fase esporofítica (diploide, 2n)')}, que corresponde à árvore ou arbusto lenhoso que vemos. O ${format.bold('gametófito (haploide, n)')} é muito reduzido e depende nutricionalmente do esporófito. A novidade evolutiva chave é a ${format.underline('heterosporia')}: os esporos se desenvolvem em dois tipos de gametófitos (masculinos e femininos) que são protegidos dentro de estruturas especializadas do esporófito (${format.bold('grãos de pólen')} e ${format.bold('óvulos')}).`,
      anatomy: `As gimnospermas exibem uma organização do corpo vegetal bem definida, com ${format.bold('órgãos verdadeiros')} e ${format.bold('sistema vascular desenvolvido')}:
- ${format.bold('Raízes:')} Sistemas radiculares extensos e ramificados que ancoram a planta e absorvem água e nutrientes do solo. Muitas coníferas estabelecem associações ${format.bold('micorrízicas')} (simbiose com fungos) que aumentam a eficiência da absorção, especialmente em solos pobres.
- ${format.bold('Caule:')} Lenhoso, com crescimento secundário (formação de ${format.italic('lenho')} e ${format.italic('casca')}) a partir do ${format.bold('câmbio vascular')}, o que permite o crescimento em diâmetro e a formação de árvores de grande porte. O lenho das coníferas é relativamente simples em estrutura, consistindo principalmente de ${format.bold('traqueídes')} (células alongadas que conduzem água e fornecem sustentação).
- ${format.bold('Folhas:')} Variadas em forma e adaptação:
* ${format.bold('Coníferas:')} Predominantemente em forma de agulha ou escama, com adaptações para reduzir a perda de água (cutícula espessa, estômatos embutidos) – importantes em ambientes frios e secos.
* ${format.bold('Cycadáceas:')} Grandes folhas compostas pinadas (semelhantes às de samambaias ou palmeiras).
* ${format.bold('Ginkgo:')} Folhas decíduas em forma de leque, com nervuras dicotômicas.
* ${format.bold('Gnetófitas:')} Variedade de formas foliares, incluindo as folhas coriáceas e alongadas de ${format.italic('Ephedra')}, as folhas largas de ${format.italic('Gnetum')} e as duas únicas folhas basais e persistentes de ${format.italic('Welwitschia mirabilis')}.

A ${format.bold('estrutura reprodutiva')} mais característica das gimnospermas são os ${format.bold('estróbilos')} (cones ou pinhas):
- ${format.bold('Estóbilos masculinos:')} Geralmente menores e mais efêmeros, produzem os ${format.bold('grãos de pólen')} em microsporângios.
- ${format.bold('Estóbilos femininos:')} Mais complexos e duradouros, contêm os ${format.bold('óvulos')} (estruturas que contêm o megasporângio, onde se desenvolve o gametófito feminino e a oosfera) sobre as escamas ovulíferas.`,
      reproduction: `A reprodução das gimnospermas é caracterizada pela independência da água para a fecundação e pela formação da semente. O ciclo é ${format.underline('esporofítico-dominante')} com ${format.underline('heterosporia')}.
1.  ${format.bold('Esporófito (2n):')} A planta lenhosa (árvore, arbusto) é o esporófito.
2.  ${format.bold('Formação dos Estróbilos:')} As estruturas reprodutivas são os ${format.bold('estróbilos')} (cones):
    *   ${format.bold('Estróbilos masculinos (estróbilos polínicos):')} Produzem os ${format.bold('grãos de pólen')}. Em cada microsporângio, células-mãe de micrósporos sofrem meiose para formar ${format.underline('micrósporos')} (n). Cada micrósporo se desenvolve em um ${format.bold('grão de pólen')}, que é o ${format.italic('gametófito masculino')} reduzido, consistindo em poucas células (célula do tubo polínico e célula generativa).
    *   ${format.bold('Estróbilos femininos (estróbilos ovulíferos):')} Produzem os ${format.bold('óvulos')}. Cada megasporângio (${format.italic('nucelo')}) é envolvido por um ou dois ${format.italic('tegumentos')}, formando o ${format.underline('óvulo')}. Dentro do megasporângio, uma célula-mãe de megásporo sofre meiose para formar quatro ${format.underline('megásporos')} (n). Apenas um megásporo sobrevive e se desenvolve no ${format.bold('gametófito feminino')}, que é multicelular e contém um ou mais ${format.italic('arquegônios')} (estruturas que contêm a oosfera).
3.  ${format.bold('Polinização:')} O ${format.underline('grão de pólen')} é liberado e transportado pelo vento (principalmente) até o ${format.underline('óvulo')} (localizado no estróbilo feminino). A polinização não é sinônimo de fecundação: o grão de pólen apenas chega perto do óvulo.
4.  ${format.bold('Formação do Tubo Polínico:')} Após a polinização, o grão de pólen germina e forma o ${format.bold('tubo polínico')}, que cresce através do megasporângio (nucelo) em direção ao arquegônio.
5.  ${format.bold('Fecundação:')} A ${format.underline('célula generativa')} do grão de pólen se divide e forma dois ${format.italic('espermatozoides')} (gametas masculinos). Um dos espermatozoides fecunda a ${format.underline('oosfera')} (gameta feminino) dentro do arquegônio, formando o ${format.bold('zigoto (2n)')}.
6.  ${format.bold('Desenvolvimento da Semente:')} O zigoto se desenvolve no ${format.bold('embrião (2n)')}. O megasporângio (nucelo) se desenvolve no ${format.underline('tecido nutritivo')} da semente (${format.bold('endosperma primário')}, n). Os tegumentos do óvulo se desenvolvem no ${format.bold('tegumento da semente')} (casca protetora). Todo o conjunto (embrião + endosperma + tegumento) constitui a ${format.bold('semente')}.
7.  ${format.bold('Dispersão e Germinação:')} Sob condições ambientais favoráveis (umidade, temperatura, luz), a semente germina. O embrião utiliza as reservas do endosperma primário para crescer e estabelecer-se como um novo esporófito.`,
      ecology: {
        distribution: `Gimnospermas têm distribuição global, mas são particularmente dominantes e características de ${format.bold('climas temperados e frios do Hemisfério Norte')}, onde formam extensas florestas boreais (${format.italic('taiga')}) e florestas montanas (${format.italic('pinheiros, abetos, lariços, espruces')}). Muitas coníferas são ${format.underline('extremamente adaptadas')} a invernos rigorosos, neve, ventos fortes e solos pobres ou ácidos. Outros grupos têm distribuições mais restritas: cicadáceas são principalmente tropicais e subtropicais; ${format.italic('Ginkgo')} é nativo da China mas cultivado mundialmente; ${format.italic('Gnetum')} é tropical; ${format.italic('Ephedra')} ocorre em regiões áridas e semi-áridas de ambos os hemisférios; e ${format.italic('Welwitschia')} é endêmica do deserto do Namibe, na África Austral.`,
        ecologicalFunctions: [
          `${format.bold('Estrutura de Ecossistemas:')} São as ${format.underline('árvores dominantes')} em vastos biomas, como a taiga, definindo a estrutura do habitat e influenciando o microclima e a disponibilidade de recursos para outras espécies.`,
          `${format.bold('Produção Primária e Sequestro de Carbono:')} Como grandes árvores longevas, são importantes produtores primários e ${format.bold('armazenam grandes quantidades de carbono')} em sua biomassa lenhosa, desempenhando um papel significativo no ciclo global de carbono.`,
          `${format.bold('Controle da Erosão:')} Sistemas radiculares extensos ajudam a estabilizar o solo e prevenir a erosão em áreas montanhosas e encostas.`,
          `${format.bold('Recursos para a Fauna:')} Sementes (pinhões), cones e folhas servem de alimento e abrigo para diversas espécies de aves, mamíferos e insetos.`,
          `${format.bold('Interações com Fungos e Outros Micro-organismos:')} Associações micorrízicas são cruciais para a nutrição de muitas coníferas, e algumas espécies estabelecem simbioses com bactérias fixadoras de nitrogênio.`,
        ],
      },
      importance: `As gimnospermas possuem grande importância ecológica, econômica e cultural.
Ecologicamente, dominam vastos biomas terrestres, influenciando o clima, o ciclo da água e a disponibilidade de nutrientes. Desempenham um papel fundamental no ${format.bold('sequestro de carbono')} atmosférico.
Economicamente, as coníferas são a principal fonte de ${format.bold('madeira')} para construção, papel e outros produtos florestais. Os pinhões (sementes de algumas espécies de ${format.italic('Pinus')} e ${format.italic('Araucaria')}) são importantes alimentos em algumas regiões. A resina de pinho é utilizada na produção de terebintina e outros produtos químicos. Algumas gimnospermas são cultivadas como plantas ornamentais.
Culturalmente, as gimnospermas, especialmente os pinheiros, possuem diversos simbolismos em diferentes culturas, representando longevidade, resistência, sabedoria e imortalidade. O ${format.italic('Ginkgo biloba')} é reverenciado na cultura oriental e utilizado na medicina tradicional. As coníferas são frequentemente utilizadas como árvores de Natal, simbolizando a celebração e a esperança.
Cientificamente, as gimnospermas são importantes para o estudo da ${format.bold('evolução das plantas terrestres')}, a adaptação a ambientes secos e frios e a biologia da semente.`,
      curiosities: [
        `${format.bold('Longevidade:')} Muitas gimnospermas estão entre as árvores mais ${format.underline('antigas')} do planeta. O pinheiro-de-bristlecone (${format.italic('Pinus longaeva')}) pode viver por mais de 5.000 anos.`,
        `${format.bold('Maior Árvore:')} A sequoia-gigante (${format.italic('Sequoiadendron giganteum')}) é a ${format.underline('maior árvore em volume')}, atingindo mais de 80 metros de altura e 7 metros de diâmetro.`,
        `${format.bold('Adaptações a Incêndios:')} Algumas coníferas desenvolveram adaptações para sobreviver e se reproduzir após incêndios florestais, como casca espessa e cones serotinosos (que liberam as sementes apenas após o calor do fogo).`,
        `${format.bold('Veneno e Remédio:')} O teixo (${format.italic('Taxus baccata')}) produz um alcaloide tóxico (taxina), mas dele é extraído o taxol, utilizado no tratamento de câncer.`,
        `${format.bold('Fósseis Vivos:')} O ${format.italic('Ginkgo biloba')} é considerado um "${format.underline('fóssil vivo')}", pois mudou muito pouco nos últimos 200 milhões de anos.`,
        `${format.bold('Sementes Viajantes:')} As sementes de algumas coníferas possuem asas que facilitam a dispersão pelo vento a longas distâncias.`,
      ],
      quiz: [
        {
          question: 'Qual característica reprodutiva distingue as gimnospermas das pteridófitas?',
          options: ['Dependência da água para a fecundação', 'Presença de tecidos vasculares', 'Produção de sementes', 'Alternância de gerações'],
          correctAnswer: 'Produção de sementes',
          explanation: `As gimnospermas são ${format.bold('espermatófitas')}, ou seja, produzem sementes, enquanto as pteridófitas são ${format.bold('esporófitas')}, ou seja, reproduzem-se por esporos.`,
        },
        {
          question: 'O que são os estróbilos (cones) encontrados nas gimnospermas?',
          options: ['Folhas modificadas para fotossíntese', 'Raízes aéreas para absorção de água', 'Estruturas reprodutivas que contêm os esporângios', 'Gametófitos independentes'],
          correctAnswer: 'Estruturas reprodutivas que contêm os esporângios',
          explanation: `Os ${format.bold('estróbilos')} são cones que abrigam os ${format.underline('esporângios')} (estruturas produtoras de esporos) e os ${format.underline('óvulos')}, relacionados à reprodução sexuada.`,
        },
        {
          question: 'O termo "semente nua" nas gimnospermas se refere a quê?',
          options: ['Ausência de endosperma na semente', 'Semente não protegida por um fruto', 'Semente dispersa pela água', 'Ausência de embrião na semente'],
          correctAnswer: 'Semente não protegida por um fruto',
          explanation: `As gimnospermas possuem sementes que ${format.underline('não são envolvidas por um ovário (fruto)')}, diferentemente das angiospermas. A semente fica exposta nas escamas do estróbilo.`,
        },
      ],
    },
  },
     {
    id: 'angiospermas',
    commonName: 'Angiospermas',
    scientificName: 'Angiospermae / Magnoliophyta',
    description: `Plantas vasculares com ${format.bold('flores e frutos')} (protegendo a semente). O grupo de plantas mais diverso.`,
    image: 'https://i.ibb.co/Wvjp4fLp/image1-0-3.png', // Updated image URL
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
      introduction: `As angiospermas (do grego ${format.italic('angios')}, vaso/invólucro, e ${format.italic('sperma')}, semente), também conhecidas como plantas com flores ou ${format.bold('magnoliófitas')}, constituem o grupo de plantas terrestres ${format.underline('mais diverso e abundante')} do planeta. Surgidas no início do período ${format.bold('Cretáceo')} (há cerca de 140 milhões de anos), elas dominaram rapidamente a maioria dos ecossistemas terrestres, exibindo uma notável variedade de formas, tamanhos, ciclos de vida e adaptações. As duas características que definem as angiospermas e explicam seu sucesso evolutivo são a presença de ${format.bold('flores')} e ${format.bold('frutos')}.

A ${format.bold('flor')} é uma estrutura complexa especializada na reprodução sexuada, que atrai polinizadores (insetos, aves, mamíferos, vento, água) e promove a fecundação eficiente. O ${format.bold('fruto')} é o ovário maduro e desenvolvido, que protege a semente em desenvolvimento e auxilia na sua dispersão (por animais, vento, água). As angiospermas são cruciais para a vida na Terra, fornecendo a base da cadeia alimentar para muitos animais, incluindo os seres humanos. São fontes de alimentos, medicamentos, fibras, madeira e outros produtos essenciais.

O ciclo de vida das angiospermas é dominado pela fase ${format.bold('esporofítica (diploide, 2n)')}. O ${format.underline('gametófito (haploide, n)')} é muito reduzido e depende nutricionalmente do esporófito. Assim como nas gimnospermas, as angiospermas apresentam ${format.underline('heterosporia')}: micrósporos se desenvolvem em grãos de pólen (gametófitos masculinos) e megásporos se desenvolvem em sacos embrionários (gametófitos femininos) dentro dos óvulos. A ${format.bold('dupla fecundação')} é um evento único nas angiospermas.`,
      anatomy: `As angiospermas apresentam uma grande diversidade de estruturas vegetativas e reprodutivas, mas compartilham algumas características anatômicas fundamentais:
- ${format.bold('Raízes:')} Sistemas radiculares variados, desde raízes pivotantes profundas até sistemas fasciculados fibrosos. Podem apresentar adaptações para armazenamento de reservas (raízes tuberosas), fixação (raízes grampiformes) ou respiração (pneumatóforos).
- ${format.bold('Caule:')} Variados em forma, tamanho e estrutura. Podem ser herbáceos (flexíveis e não lenhosos) ou lenhosos (rígidos e com crescimento secundário). O ${format.bold('crescimento secundário')}, a partir do ${format.underline('câmbio vascular')}, permite o aumento em diâmetro e a formação de árvores de grande porte.
- ${format.bold('Folhas:')} Apresentam uma enorme diversidade de formas, tamanhos, texturas e padrões de nervação. A morfologia foliar é altamente influenciada pelo ambiente.
- ${format.bold('Flor:')} A estrutura reprodutiva característica. Tipicamente, uma flor completa consiste em:
*   ${format.bold('Sépalas:')} Protegem o botão floral.
*   ${format.bold('Pétalas:')} Atração de polinizadores.
*   ${format.bold('Estames:')} Órgãos masculinos (produzem o pólen).
*   ${format.bold('Carpelos:')} Órgãos femininos (contêm os óvulos). O ovário do carpelo se desenvolve no fruto.

O ${format.bold('fruto')} é um ovário maduro que protege a semente e auxilia na dispersão. Apresenta uma grande diversidade de formas, tamanhos, cores e mecanismos de dispersão.`,
      reproduction: `O ciclo de vida das angiospermas é caracterizado pela ${format.underline('dominância do esporófito')}, ${format.underline('heterosporia')}, ${format.underline('polinização')}, ${format.underline('fecundação dupla')} e formação de ${format.underline('sementes protegidas por frutos')}.
1.  ${format.bold('Esporófito (2n):')} A planta (árvore, arbusto, erva) é o esporófito.
2.  ${format.bold('Formação das Flores:')} As flores são as estruturas reprodutivas.
    *   ${format.bold('Estames (órgãos masculinos):')} Nas ${format.italic('anteras')} dos estames, células-mãe de micrósporos sofrem meiose para formar ${format.underline('micrósporos (n)')}. Cada micrósporo se desenvolve em um ${format.bold('grão de pólen')} (gametófito masculino), contendo duas células: a ${format.italic('célula do tubo polínico')} e a ${format.italic('célula generativa')}.
    *   ${format.bold('Carpelos (órgãos femininos):')} Dentro do ${format.underline('ovário')} do carpelo, os ${format.bold('óvulos')} contêm um ${format.italic('megasporângio')}. Uma célula-mãe de megásporo sofre meiose para formar quatro ${format.underline('megásporos (n)')}. Apenas um megásporo sobrevive e se desenvolve no ${format.bold('saco embrionário')} (gametófito feminino), que é reduzido e contém tipicamente oito núcleos haploides, incluindo a ${format.italic('oosfera')} (gameta feminino) e dois ${format.italic('núcleos polares')}.
3.  ${format.bold('Polinização:')} O grão de pólen é transferido para o ${format.bold('estigma')} (parte do carpelo).
4.  ${format.bold('Fecundação:')} O grão de pólen germina e forma o ${format.bold('tubo polínico')}, que cresce através do estilete até o ovário e atinge o óvulo. A ${format.underline('célula generativa')} se divide em dois ${format.italic('espermatozoides')}. Ocorre a ${format.bold('dupla fecundação')}: um espermatozoide fecunda a ${format.underline('oosfera')}, formando o ${format.bold('zigoto (2n)')}, que dará origem ao embrião. O outro espermatozoide se funde com os ${format.underline('dois núcleos polares')}, formando o ${format.bold('endosperma (3n)')}, um tecido nutritivo para o embrião.
5.  ${format.bold('Formação da Semente e do Fruto:')} O ${format.underline('óvulo')} se desenvolve na ${format.bold('semente')}, com o embrião e o endosperma envolvidos por um tegumento protetor. O ${format.underline('ovário')} se desenvolve no ${format.bold('fruto')}, que protege a semente e auxilia na dispersão.
6.  ${format.bold('Dispersão e Germinação:')} A semente é dispersa e, em condições favoráveis, germina, dando origem a um novo esporófito.`,
      ecology: {
        distribution: `As angiospermas são encontradas em praticamente ${format.underline('todos os habitats terrestres')}, desde desertos áridos até florestas tropicais úmidas, desde as regiões polares até o equador, e também em ambientes aquáticos (água doce e salgada). Sua grande diversidade e capacidade de adaptação permitiram que colonizassem uma variedade incrível de nichos ecológicos.`,
        ecologicalFunctions: [
          `${format.bold('Base das Cadeias Alimentares:')} Servem como a principal fonte de alimento para uma vasta gama de herbívoros, onívoros e detritívoros, sustentando a vida em muitos ecossistemas.`,
          `${format.bold('Produção de Oxigênio:')} Através da fotossíntese, liberam oxigênio na atmosfera, essencial para a respiração da maioria dos organismos.`,
          `${format.bold('Ciclagem de Nutrientes:')} Participam ativamente na ciclagem de nutrientes, absorvendo elementos do solo e incorporando-os em sua biomassa, que é posteriormente decomposta e devolvida ao ambiente.`,
          `${format.bold('Formação e Estabilização do Solo:')} Sistemas radiculares ajudam a prevenir a erosão e a estabilizar o solo, enquanto a matéria orgânica proveniente das plantas contribui para a fertilidade do solo.`,
          `${format.bold('Regulação do Clima:')} Influenciam o clima local e regional através da transpiração (liberação de água na atmosfera) e do sombreamento.`,
          `${format.bold('Hábitat e Refúgio:')} Fornecem abrigo e locais de reprodução para inúmeras espécies de animais, desde insetos até grandes mamíferos.`,
          `${format.bold('Polinização e Dispersão:')} Estabelecem relações mutualísticas com diversos animais para a polinização e a dispersão de sementes, mantendo a diversidade e a resiliência dos ecossistemas.`,
        ],
      },
      importance: `As angiospermas são de extrema importância ecológica, econômica e cultural.
Ecologicamente, são a base da ${format.bold('biodiversidade')} e dos serviços ecossistêmicos em quase todos os ambientes terrestres e aquáticos.
Economicamente, fornecem a maior parte dos ${format.bold('alimentos')} consumidos pela humanidade (cereais, frutas, legumes, verduras, óleos, especiarias), além de ${format.bold('medicamentos')}, ${format.bold('fibras')} (algodão, linho), ${format.bold('madeira')} e ${format.bold('combustíveis')} (biocombustíveis).
Culturalmente, as angiospermas estão presentes em diversas manifestações artísticas, religiosas e sociais, com simbolismos associados à beleza, fertilidade, cura, proteção e renovação.
Cientificamente, são importantes para o estudo da ${format.bold('evolução vegetal')}, a ${format.bold('genética')}, a ${format.bold('ecologia')} e a ${format.bold('biotecnologia')}.`,
      curiosities: [
        `${format.bold('Maior Flor:')} A flor da ${format.italic('Rafflesia arnoldii')} pode atingir mais de ${format.underline('1 metro de diâmetro')} e pesar até 11 kg.`,
        `${format.bold('Menor Flor:')} As flores de ${format.italic('Wolffia globosa')} medem cerca de ${format.underline('0,5 mm')}.`,
        `${format.bold('Maior Inflorescência:')} A inflorescência da ${format.italic('Amorphophallus titanum')} pode atingir mais de ${format.underline('3 metros de altura')}.`,
        `${format.bold('Sementes Mais Leves:')} As sementes de orquídeas são extremamente pequenas e leves, dispersas pelo vento como poeira.`,
        `${format.bold('Sementes Mais Pesadas:')} O coco-do-mar (${format.italic('Lodoicea maldivica')}) produz a ${format.underline('maior semente do mundo')}, que pode pesar até 25 kg.`,
        `${format.bold('Plantas Carnívoras:')} Algumas angiospermas desenvolveram mecanismos para capturar e digerir insetos e outros pequenos animais, obtendo nutrientes em solos pobres.`,
        `${format.bold('Plantas sem Clorofila:')} Algumas angiospermas são parasitas ou mico-heterotróficas (obtêm nutrientes de fungos) e perderam a capacidade de fazer fotossíntese.`,
      ],
      quiz: [
        {
          question: 'Qual é a estrutura reprodutiva característica das angiospermas?',
          options: ['Estóbilo', 'Soro', 'Flor', 'Cone'],
          correctAnswer: 'Flor',
          explanation: `As ${format.bold('flores')} são estruturas complexas especializadas na reprodução sexuada, que atraem polinizadores e promovem a fecundação.`,
        },
        {
          question: 'Qual processo é exclusivo das angiospermas e resulta na formação do embrião e do endosperma?',
          options: ['Polinização cruzada', 'Fecundação simples', 'Fecundação dupla', 'Dispersão por animais'],
          correctAnswer: 'Fecundação dupla',
          explanation: `Na ${format.bold('fecundação dupla')}, um espermatozoide fecunda a oosfera (formando o zigoto) e outro se funde aos núcleos polares (formando o endosperma).`,
        },
        {
          question: 'Qual é a função do fruto nas angiospermas?',
          options: ['Atrair polinizadores', 'Realizar a fotossíntese', 'Proteger e auxiliar na dispersão da semente', 'Absorver água do solo'],
          correctAnswer: 'Proteger e auxiliar na dispersão da semente',
          explanation: `O ${format.bold('fruto')} protege a semente em desenvolvimento e facilita sua dispersão por diversos agentes (animais, vento, água).`,
        },
      ],
    },
  },
];

