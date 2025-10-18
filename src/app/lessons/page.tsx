'use client';
import { chapters } from '@/lib/data';
import { ChapterCard } from '@/components/lessons/chapter-card';
import useLocalStorage from '@/hooks/use-local-storage';
import { useEffect, useState } from 'react';

type Progress = {
  [slug: string]: {
    completed: boolean;
    score: number;
    total: number;
  };
};

export default function LessonsPage() {
  const [progress] = useLocalStorage<Progress>('lingualeap-progress', {});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Your Learning Journey
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-muted-foreground">
          Select a chapter to begin. Completed chapters will be marked with a check.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {chapters.map(chapter => (
          <ChapterCard
            key={chapter.slug}
            chapter={chapter}
            isCompleted={isClient ? progress[chapter.slug]?.completed ?? false : false}
          />
        ))}
      </div>
    </div>
  );
}
