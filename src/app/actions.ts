'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { getChapter } from './lib/data';
import { generatePersonalizedLearningPaths } from './ai/flows/personalized-learning-paths';
import type { PersonalizedLearningPathsOutput } from './ai/flows/personalized-learning-paths';

const quizSchema = z.record(z.string());

export async function submitQuiz(
  chapterSlug: string,
  prevState: any,
  formData: FormData
) {
  const chapter = getChapter(chapterSlug);
  if (!chapter) {
    return { message: 'Chapter not found.', error: true };
  }

  const parsedData = quizSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsedData.success) {
    return { message: 'Invalid form data.', error: true };
  }

  const userAnswers = parsedData.data;
  let score = 0;
  const totalQuestions = chapter.quiz.questions.length;

  chapter.quiz.questions.forEach(q => {
    if (userAnswers[`question-${q.id}`] === q.correctAnswer) {
      score++;
    }
  });

  const quizResultForAI = {
    chapter: chapter.title,
    score: score,
    totalQuestions: totalQuestions,
  };

  let personalization: PersonalizedLearningPathsOutput | null = null;
  try {
    personalization = await generatePersonalizedLearningPaths({
      quizResults: [quizResultForAI],
      studentGoals: "Improve overall English grammar and fluency for professional communication."
    });
  } catch (e) {
    console.error("AI flow failed:", e);
    // Continue without personalization if AI fails
  }

  const results = {
    score,
    total: totalQuestions,
    answers: userAnswers,
    personalization,
  };

  const params = new URLSearchParams({
    data: JSON.stringify(results),
  });

  redirect(`/lessons/${chapterSlug}/results?${params.toString()}`);
}
