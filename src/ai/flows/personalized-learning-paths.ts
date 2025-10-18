'use server';

/**
 * @fileOverview Generates personalized learning paths based on quiz performance.
 *
 * - generatePersonalizedLearningPaths - A function that generates personalized learning paths.
 * - PersonalizedLearningPathsInput - The input type for the generatePersonalizedLearningPaths function.
 * - PersonalizedLearningPathsOutput - The return type for the generatePersonalizedLearningPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathsInputSchema = z.object({
  quizResults: z
    .array(
      z.object({
        chapter: z.string().describe('The chapter name or topic.'),
        score: z.number().describe('The score obtained in the quiz for the chapter.'),
        totalQuestions: z.number().describe('The total number of questions in the quiz.'),
      })
    )
    .describe('An array of quiz results for different chapters.'),
  studentGoals: z.string().describe('The learning goals of the student.'),
});

export type PersonalizedLearningPathsInput = z.infer<typeof PersonalizedLearningPathsInputSchema>;

const PersonalizedLearningPathsOutputSchema = z.object({
  suggestedPaths: z
    .array(
      z.object({
        chapter: z.string().describe('The chapter or topic to focus on.'),
        reason: z.string().describe('The reason for suggesting this chapter, based on quiz performance.'),
      })
    )
    .describe('An array of suggested learning paths with reasons.'),
  overallFeedback: z.string().describe('Overall feedback on the student performance and areas for improvement.'),
});

export type PersonalizedLearningPathsOutput = z.infer<typeof PersonalizedLearningPathsOutputSchema>;

export async function generatePersonalizedLearningPaths(
  input: PersonalizedLearningPathsInput
): Promise<PersonalizedLearningPathsOutput> {
  return personalizedLearningPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathsPrompt',
  input: {schema: PersonalizedLearningPathsInputSchema},
  output: {schema: PersonalizedLearningPathsOutputSchema},
  prompt: `You are an expert learning path generator. Analyze the student's quiz results and their stated learning goals to suggest personalized learning paths.

Quiz Results:
{{#each quizResults}}
- Chapter: {{chapter}}, Score: {{score}}/{{totalQuestions}}
{{/each}}

Student Goals: {{studentGoals}}

Based on this information, suggest a few learning paths (chapters) to focus on, providing a reason for each suggestion. Also, give overall feedback on the student's performance and areas for improvement.

Format your response as a JSON object:
{
  "suggestedPaths": [
    {
      "chapter": "Chapter Name",
      "reason": "Reason for suggestion"
    }
  ],
  "overallFeedback": "Overall feedback"
}
`,
});

const personalizedLearningPathsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathsFlow',
    inputSchema: PersonalizedLearningPathsInputSchema,
    outputSchema: PersonalizedLearningPathsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
