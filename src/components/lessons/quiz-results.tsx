'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Check, Lightbulb, RefreshCw, X, ArrowRight } from 'lucide-react';
import type { Question } from '@/lib/types';
import type { PersonalizedLearningPathsOutput } from '@/ai/flows/personalized-learning-paths';

type ResultsData = {
  score: number;
  total: number;
  answers: Record<string, string>;
  personalization: PersonalizedLearningPathsOutput | null;
};

interface QuizResultsProps {
  questions: Question[];
  chapterSlug: string;
}

export function QuizResults({ questions, chapterSlug }: QuizResultsProps) {
  const searchParams = useSearchParams();
  const data = searchParams.get('data');

  const results: ResultsData | null = useMemo(() => {
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch (e) {
      return null;
    }
  }, [data]);

  if (!results) {
    return (
      <div className="text-center">
        <p>Could not load results.</p>
        <Button asChild className="mt-4">
          <Link href="/lessons">Back to Lessons</Link>
        </Button>
      </div>
    );
  }

  const { score, total, answers, personalization } = results;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  const getFeedbackMessage = (percentage: number) => {
    if (percentage === 100) return "Perfect Score! You're a true master.";
    if (percentage >= 75) return 'Excellent work! You have a great understanding.';
    if (percentage >= 50) return 'Good job! A little more practice will make perfect.';
    return "Don't worry, practice makes perfect. Review the feedback below.";
  };

  return (
    <div className="space-y-8">
      <Card className="text-center shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-4xl">Your Results</CardTitle>
          <CardDescription className="text-lg">{getFeedbackMessage(percentage)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <div className="relative h-40 w-40">
            <svg className="h-full w-full" viewBox="0 0 100 100">
              <circle
                className="stroke-current text-gray-200"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              ></circle>
              <circle
                className="stroke-current text-primary"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset={`calc(251.2 - (251.2 * ${percentage}) / 100)`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">{score}/{total}</span>
              <span className="text-sm text-muted-foreground">Correct</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center gap-4">
          <Button asChild variant="outline">
            <Link href={`/lessons/${chapterSlug}/quiz`}>
              <RefreshCw className="mr-2 h-4 w-4" /> Try Again
            </Link>
          </Button>
          <Button asChild>
            <Link href="/lessons">
              Continue Learning <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>

      {personalization && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Lightbulb className="h-8 w-8 text-accent" />
              <CardTitle className="font-headline text-2xl">Personalized Feedback</CardTitle>
            </div>
            <CardDescription>{personalization.overallFeedback}</CardDescription>
          </CardHeader>
          {personalization.suggestedPaths.length > 0 && (
            <CardContent>
              <h4 className="font-semibold mb-2">Here's what to focus on next:</h4>
              <div className="space-y-2">
                {personalization.suggestedPaths.map(path => (
                    <div key={path.chapter} className="p-4 bg-muted/50 rounded-lg">
                        <p className="font-bold">{path.chapter}</p>
                        <p className="text-sm text-muted-foreground">{path.reason}</p>
                    </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Review Your Answers</CardTitle>
          <CardDescription>See which questions you missed and learn from your mistakes.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {questions.map(q => {
              const userAnswer = answers[`question-${q.id}`];
              const isCorrect = userAnswer === q.correctAnswer;
              return (
                <AccordionItem value={`item-${q.id}`} key={q.id}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center gap-4">
                      {isCorrect ? (
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-destructive flex-shrink-0" />
                      )}
                      <span className="flex-1">{q.questionText}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-4 bg-muted/50 rounded-b-md">
                    <p>Your answer: <span className={isCorrect ? 'text-green-600' : 'text-destructive'}>{userAnswer || 'Not answered'}</span></p>
                    {!isCorrect && <p>Correct answer: <span className="text-green-600">{q.correctAnswer}</span></p>}
                    <p className="mt-2 text-sm text-muted-foreground border-t pt-2">{q.explanation}</p>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
