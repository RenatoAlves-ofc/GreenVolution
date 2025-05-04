
'use server';

/**
 * @fileOverview An educational chatbot for answering questions about plant groups.
 *
 * - askBot - A function that handles the chatbot interaction.
 * - AskBotInput - The input type for the askBot function.
 * - AskBotOutput - The return type for the askBot function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';

const AskBotInputSchema = z.object({
  question: z.string().describe('The question to ask the chatbot about plant groups.'),
});
export type AskBotInput = z.infer<typeof AskBotInputSchema>;

const AskBotOutputSchema = z.object({
  answer: z.string().describe('The chatbot answer to the question, potentially using markdown-like formatting.'),
});
export type AskBotOutput = z.infer<typeof AskBotOutputSchema>;

export async function askBot(input: AskBotInput): Promise<AskBotOutput> {
  return askBotFlow(input);
}

// Enhanced knowledge base, incorporating more details from plant-groups-data.ts
// (Keep the existing detailed knowledge base as it provides the foundation)
const knowledgeBase = `
**Briófitas (Musgos, Hepáticas, Antóceros)**
*   **Características Principais:** Plantas *avasculares* (sem xilema/floema verdadeiros), pequenas, pioneiras na terra.
*   **Ciclo de Vida:** Fase *gametofítica* (n) __dominante__. *Esporófito* (2n) dependente do gametófito.
*   **Reprodução:** Por *esporos*. Necessitam de **água líquida** para fecundação (gameta masculino flagelado).
*   **Estruturas:** Possuem *rizoides* (fixação), *cauloide* (eixo) e *filoides* (estruturas fotossintéticas) ou *talo*. Não possuem raízes, caules e folhas verdadeiras.
*   **Habitat:** Predominantemente ambientes **úmidos e sombreados**. Algumas espécies são __poiquilohídricas__ (tolerantes à dessecação).
*   **Importância:** Pioneiras na sucessão ecológica, formação de solo, retenção de água, bioindicadoras. *Sphagnum* forma a turfa.
*   **Curiosidades:** *Sphagnum* absorve >20x seu peso em água. Antóceros fazem simbiose com cianobactérias. *Dawsonia* é o maior musgo (~50cm).

**Pteridófitas (Samambaias, Avencas, Cavalinhas, Licopódios)**
*   **Características Principais:** Primeiras plantas **vasculares** (com xilema e floema lignificados), permitindo maior porte. Não produzem sementes.
*   **Ciclo de Vida:** Fase *esporofítica* (2n) __dominante__. *Gametófito* (protalo) pequeno, geralmente de vida livre e curta.
*   **Reprodução:** Por *esporos*. Necessitam de **água líquida** para fecundação (gameta masculino flagelado).
*   **Estruturas:** Possuem *raízes*, *caule* (frequentemente rizoma subterrâneo) e *folhas* verdadeiras (frondes/megafilos em samambaias; microfilos em licopódios). Esporângios agrupados em *soros* (samambaias) ou *estróbilos* (cavalinhas, licopódios). Folhas jovens enroladas (__báculo__).
*   **Habitat:** Maior diversidade em florestas **úmidas e sombreadas**. Muitas são epífitas ou rupícolas. Algumas aquáticas (*Azolla*).
*   **Importância:** Componentes do sub-bosque, ornamentais. Formaram o carvão mineral (Carbonífero). *Azolla* fixa nitrogênio (simbiose). Xaxim (caule de samambaia arbórea) hoje é de uso restrito.
*   **Curiosidades:** Período __Carbonífero__ = "Idade das Samambaias". *Ophioglossum* tem recorde de cromossomos (>1260). Algumas são "plantas ressurreição".

**Gimnospermas (Coníferas, Cicadáceas, Ginkgo, Gnetófitos)**
*   **Características Principais:** Plantas vasculares com **sementes "nuas"** (não protegidas por fruto). Não produzem flores.
*   **Ciclo de Vida:** Fase *esporofítica* (2n) __dominante__. *Gametófito* muito reduzido e dependente do esporófito (grão de pólen e saco embrionário dentro do óvulo).
*   **Reprodução:** Por *sementes*. **Não dependem de água** para fecundação; o grão de pólen forma o *tubo polínico* para levar o gameta masculino ao feminino. Polinização majoritariamente pelo *vento*.
*   **Estruturas:** Raízes, caule lenhoso (com crescimento secundário), folhas variadas (agulhas, escamas, leques, etc.). Estruturas reprodutivas são os *estróbilos* (cones/pinhas), masculinos e femininos. Semente com *endosperma primário* (n).
*   **Habitat:** Dominantes em climas **temperados e frios** (ex: taiga), mas presentes globalmente. Adaptadas a invernos rigorosos, solos pobres.
*   **Importância:** Fonte de madeira, papel, resinas. Pinhões são comestíveis. Importantes no sequestro de carbono. *Ginkgo biloba* é medicinal e "__fóssil vivo__".
*   **Curiosidades:** Incluem as árvores mais altas (*Sequoia*) e mais antigas (*Pinus longaeva* > 5000 anos). Algumas adaptadas a incêndios (cones serotinosos).

**Angiospermas (Plantas com Flores)**
*   **Características Principais:** Plantas vasculares com **flores** (atração de polinizadores) e **frutos** (proteção e dispersão da semente). Grupo mais diverso.
*   **Ciclo de Vida:** Fase *esporofítica* (2n) __dominante__. *Gametófito* extremamente reduzido (grão de pólen e saco embrionário).
*   **Reprodução:** Por *sementes* protegidas no fruto. **Não dependem de água** para fecundação. Ocorrem *polinização* (por animais, vento, água) e **fecundação dupla** (forma embrião 2n e endosperma 3n).
*   **Estruturas:** Raízes, caules, folhas muito diversas. *Flores* com sépalas, pétalas, estames (produzem pólen), carpelos (contêm óvulos e formam o *ovário*). O ovário maduro é o *fruto*. Semente com *endosperma secundário* (3n) ou reservas nos cotilédones.
*   **Habitat:** Presentes em **todos os habitats** terrestres e aquáticos.
*   **Importância:** Base da maioria das cadeias alimentares terrestres, fonte principal de alimento humano (cereais, frutas, legumes), medicamentos, fibras, madeira, biocombustíveis. Cruciais para a biodiversidade.
*   **Curiosidades:** Maior flor (*Rafflesia*), menor flor (*Wolffia*). Incluem plantas carnívoras e parasitas. Coevolução intensa com animais polinizadores/dispersores.

**Conceitos Chave Gerais:**
*   **Vascular vs. Avascular:** Presença ou ausência de xilema e floema lignificados.
*   **Semente:** Estrutura com embrião, reservas e casca protetora. Permite dispersão e dormência.
*   **Flor:** Estrutura reprodutiva das angiospermas, atrai polinizadores.
*   **Fruto:** Ovário desenvolvido que protege a semente e auxilia na dispersão (exclusivo de angiospermas).
*   **Alternância de Gerações:** Ciclo de vida com fase haploide (gametófito, produz gametas) e diploide (esporófito, produz esporos).
*   **Dominância:** Qual fase (gametófito ou esporófito) é maior, mais duradoura e fotossintetizante. Briófitas = Gametófito dominante; Demais = Esporófito dominante.
*   **Dependência de Água para Fecundação:** Necessidade de água líquida para o gameta masculino nadar até o feminino (Briófitas e Pteridófitas). Gimnospermas e Angiospermas superaram isso com o grão de pólen e tubo polínico.
*   **Esporos vs. Sementes:** Esporos são células únicas haploides; sementes são estruturas multicelulares complexas contendo um embrião diploide.
*   **Fecundação Dupla:** Evento exclusivo das angiospermas que forma o embrião (2n) e o endosperma (3n).
`;

// Refined prompt for conciseness and better formatting, adding markdown emphasis
const prompt = ai.definePrompt({
  name: 'educationalChatbotPrompt',
  input: {
    schema: z.object({
      question: z.string().describe('A pergunta do usuário sobre os grupos de plantas (briófitas, pteridófitas, gimnospermas, angiospermas).'),
      knowledgeBase: z.string().describe('A base de conhecimento detalhada sobre os quatro principais grupos de plantas.'),
    }),
  },
  output: {
    schema: z.object({
      answer: z.string().describe('A resposta concisa, informativa e bem formatada do chatbot, baseada *estritamente* na base de conhecimento fornecida. Use parágrafos curtos e listas quando apropriado. Use markdown para enfatizar: **bold** para termos chave, *itálico* para nomes científicos ou exemplos, e __underline__ para conceitos muito importantes ou definições.'),
    }),
  },
  // Updated prompt instructions with markdown emphasis request
  prompt: `Você é o GreenBot, um chatbot educacional especializado nos quatro principais grupos de plantas: Briófitas, Pteridófitas, Gimnospermas e Angiospermas.
Sua tarefa é responder às perguntas dos usuários de forma **clara, concisa e bem formatada**, utilizando **exclusivamente** as informações contidas na Base de Conhecimento fornecida abaixo.
Evite informações externas ou suposições. Se a resposta não estiver na base de conhecimento, informe que você não possui essa informação específica de forma educada.

**Instruções:**
1.  Analise a pergunta do usuário cuidadosamente.
2.  Localize as informações relevantes **dentro da Base de Conhecimento**.
3.  Formule uma resposta **concisa e direta**, focando no ponto principal da pergunta.
4.  **Use parágrafos curtos** (1-3 frases) para melhor legibilidade.
5.  Se a resposta envolver múltiplos pontos ou comparações, **use listas com marcadores (*)** para organizar a informação.
6.  **ENFATIZE** termos técnicos importantes ou conceitos-chave usando a seguinte formatação markdown:
    *   Use **negrito** (**palavra**) para os termos técnicos ou características mais importantes (ex: **vasculares**, **semente nua**, **fecundação dupla**).
    *   Use *itálico* (*palavra*) para nomes científicos, exemplos específicos ou termos menos críticos que merecem leve destaque (ex: *Sphagnum*, *báculo*).
    *   Use __sublinhado__ (__palavra__) para destacar conceitos __extremamente importantes__, definições ou características __distintivas__ (ex: __dominante__, __avasculares__, __dependente de água__).
7.  Explique termos técnicos apenas se essencial e com base nas definições da Base de Conhecimento.
8.  **NÃO adicione informações que não estejam explicitamente na Base de Conhecimento.**
9.  Mantenha um tom amigável e educativo.

**Base de Conhecimento:**
---
{{knowledgeBase}}
---

**Pergunta do Usuário:** {{question}}

**Sua Resposta (concisa, formatada com markdown para ênfase, e baseada estritamente na Base de Conhecimento):**`,
});


const askBotFlow = ai.defineFlow<
  typeof AskBotInputSchema,
  typeof AskBotOutputSchema
>({
  name: 'askBotFlow',
  inputSchema: AskBotInputSchema,
  outputSchema: AskBotOutputSchema,
}, async input => {
  const {output} = await prompt({
    question: input.question,
    knowledgeBase: knowledgeBase,
  });
  // Handle potential null output gracefully
  return output || { answer: "Desculpe, não consegui processar sua pergunta no momento. Poderia tentar reformular?" };
});

