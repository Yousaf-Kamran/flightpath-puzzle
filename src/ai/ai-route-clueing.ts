'use server';

/**
 * @fileOverview An AI tool that selects the best aircraft for the game, revealing route information gradually.
 *
 * - selectBestAircraft - A function that selects the best aircraft for the game.
 * - SelectBestAircraftInput - The input type for the selectBestAircraft function.
 * - SelectBestAircraftOutput - The return type for the selectBestAircraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SelectBestAircraftInputSchema = z.object({
  availableAircraft: z.array(z.string()).describe('An array of available aircraft identifiers.'),
  currentQuestionCount: z.number().describe('The number of questions the user has already asked.'),
});
export type SelectBestAircraftInput = z.infer<typeof SelectBestAircraftInputSchema>;

const SelectBestAircraftOutputSchema = z.object({
  selectedAircraft: z.string().describe('The identifier of the selected aircraft.'),
  reason: z.string().describe('The reason for selecting this aircraft.'),
});
export type SelectBestAircraftOutput = z.infer<typeof SelectBestAircraftOutputSchema>;

export async function selectBestAircraft(input: SelectBestAircraftInput): Promise<SelectBestAircraftOutput> {
  return selectBestAircraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'selectBestAircraftPrompt',
  input: {schema: SelectBestAircraftInputSchema},
  output: {schema: SelectBestAircraftOutputSchema},
  prompt: `You are a game administrator selecting the best aircraft for a geography guessing game.

The goal is to select an aircraft that provides a challenging but solvable puzzle for the player.

Consider the following factors:

*   The aircraft's route should be interesting and not too obvious.
*   The aircraft's route should not be too short or too long.
*   The aircraft's route should have enough identifiable landmarks to allow the player to make an educated guess.
*   The number of questions the user has already asked should be considered.
    As the user asks more questions, the selected aircraft should reveal more information about its route.

Available Aircraft: {{{availableAircraft}}}
Current Question Count: {{{currentQuestionCount}}}

Based on these considerations, select the best aircraft from the available options and explain your reasoning.

Output in JSON format.
`,
});

const selectBestAircraftFlow = ai.defineFlow(
  {
    name: 'selectBestAircraftFlow',
    inputSchema: SelectBestAircraftInputSchema,
    outputSchema: SelectBestAircraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
