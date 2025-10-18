'use server';
/**
 * @fileOverview An AI-powered grammar tool that intelligently monitors compositions,
 * proactively corrects common grammar mistakes, and uses reasoning to determine
 * if a potential error is genuinely an error given the context.
 *
 * - correctGrammar - A function that handles the grammar correction process.
 * - CorrectGrammarInput - The input type for the correctGrammar function.
 * - CorrectGrammarOutput - The return type for the correctGrammar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CorrectGrammarInputSchema = z.object({
  text: z
    .string()
    .describe('The text to be checked for grammar mistakes.'),
});
export type CorrectGrammarInput = z.infer<typeof CorrectGrammarInputSchema>;

const CorrectGrammarOutputSchema = z.object({
  correctedText: z.string().describe('The text corrected for grammar mistakes.'),
  explanation: z.string().describe('Explanation of the changes made.'),
});
export type CorrectGrammarOutput = z.infer<typeof CorrectGrammarOutputSchema>;

export async function correctGrammar(input: CorrectGrammarInput): Promise<CorrectGrammarOutput> {
  return correctGrammarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'correctGrammarPrompt',
  input: {schema: CorrectGrammarInputSchema},
  output: {schema: CorrectGrammarOutputSchema},
  prompt: `You are an AI-powered grammar tool that intelligently monitors compositions,
proactively corrects common grammar mistakes, and uses reasoning to determine
if a potential error is genuinely an error given the context.

Correct the following text:

{{{text}}}

Explain the changes you made, and why they were necessary. If no changes were necessary, explain why the text is already correct.
Make sure the corrected text is fluent, natural, and easy to understand.
Corrected Text:`, 
});

const correctGrammarFlow = ai.defineFlow(
  {
    name: 'correctGrammarFlow',
    inputSchema: CorrectGrammarInputSchema,
    outputSchema: CorrectGrammarOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
