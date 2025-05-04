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
  answer: z.string().describe('The chatbot answer to the question.'),
});
export type AskBotOutput = z.infer<typeof AskBotOutputSchema>;

export async function askBot(input: AskBotInput): Promise<AskBotOutput> {
  return askBotFlow(input);
}

const knowledgeBase = `
Briófitas (mosses, liverworts, and hornworts):
  - Non-vascular plants, meaning they lack specialized tissues for transporting water and nutrients.
  - They are small and typically found in moist environments.
  - Reproduce via spores.

Pteridófitas (ferns, horsetails, and clubmosses):
  - Vascular plants, but they do not produce seeds.
  - They have specialized tissues for transporting water and nutrients.
  - Reproduce via spores.

Gimnospermas (conifers, cycads, and ginkgo):
  - Vascular plants that produce seeds, but the seeds are not enclosed in a fruit.
  - Typically have needle-like or scale-like leaves.
  - Examples include pine trees and fir trees.

Angiospermas (flowering plants):
  - Vascular plants that produce seeds enclosed in a fruit.
  - The most diverse group of plants, with a wide range of adaptations.
  - Reproduce via seeds that are protected inside a fruit.

Key Differences:
  - Briófitas are non-vascular, while pteridófitas, gimnospermas, and angiospermas are vascular.
  - Pteridófitas reproduce via spores, while gimnospermas and angiospermas reproduce via seeds.
  - Gimnospermas have naked seeds, while angiospermas have seeds enclosed in a fruit.
  - Angiosperms are the most diverse and have flowers and fruit, while gymnosperms do not have flowers or fruit.

Habitat:
  - Briófitas: Damp, shady environments.
  - Pteridófitas: Moist forests and wetlands.
  - Gimnospermas: Temperate and cold regions.
  - Angiospermas: Found in a wide variety of habitats.
`;

const prompt = ai.definePrompt({
  name: 'educationalChatbotPrompt',
  input: {
    schema: z.object({
      question: z.string().describe('The question about plant groups.'),
      knowledgeBase: z.string().describe('The knowledge base about plant groups.'),
    }),
  },
  output: {
    schema: z.object({
      answer: z.string().describe('The chatbot answer to the question.'),
    }),
  },
  prompt: `You are an educational chatbot designed to answer questions about plant groups (briófitas, pteridófitas, gimnospermas, and angiospermas).
  Use the following knowledge base to answer the question.

  Knowledge Base:
  {{knowledgeBase}}

  Question: {{question}}

  Answer:`,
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
  return output!;
});
