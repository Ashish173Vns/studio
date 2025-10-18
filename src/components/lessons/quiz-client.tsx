'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useFormState } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Chapter } from '@/lib/types';
import { submitQuiz } from '@/app/actions';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, ArrowRight } from 'lucide-react';

interface QuizClientProps {
  chapter: Chapter;
}

const FormSchema = z.object({}).catchall(z.string());

export function QuizClient({ chapter }: QuizClientProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [initialState, setInitialState] = useState({ message: '', error: false });
  
  const formAction = submitQuiz.bind(null, chapter.slug);
  const [state, dispatch] = useFormState(formAction, initialState);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  const questions = chapter.quiz.questions;
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    const fieldName = `question-${currentQuestion.id}`;
    form.trigger(fieldName as any).then(isValid => {
      if (isValid && !isLastQuestion) {
        setCurrentQuestionIndex(prev => prev + 1);
      }
    });
  };

  return (
    <div className="container max-w-2xl py-12">
      <Form {...form}>
        <form action={dispatch}>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{chapter.quiz.title}</CardTitle>
              <CardDescription>
                Question {currentQuestionIndex + 1} of {questions.length}
              </CardDescription>
              <Progress value={progress} className="mt-4" />
            </CardHeader>
            <CardContent className="min-h-[250px]">
              {questions.map((question, index) => (
                <div key={question.id} className={currentQuestionIndex === index ? 'block' : 'hidden'}>
                  <FormField
                    control={form.control}
                    name={`question-${question.id}`}
                    rules={{ required: 'Please select an answer.' }}
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        <FormLabel className="text-xl font-semibold">
                          {question.questionText}
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2"
                          >
                            {question.options.map(option => (
                              <FormItem
                                key={option}
                                className="flex items-center space-x-3 space-y-0 rounded-md border p-4 transition-all hover:bg-accent/50 has-[:checked]:bg-accent has-[:checked]:text-accent-foreground"
                              >
                                <FormControl>
                                  <RadioGroupItem value={option} />
                                </FormControl>
                                <FormLabel className="font-normal w-full cursor-pointer">
                                  {option}
                                </FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ))}
              {state?.error && (
                <Alert variant="destructive" className="mt-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              {isLastQuestion ? (
                <Button type="submit" size="lg" className="w-full">
                  Finish & See Results
                </Button>
              ) : (
                <Button type="button" size="lg" className="w-full" onClick={handleNext}>
                  Next Question <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
