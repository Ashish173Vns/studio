import { notFound } from 'next/navigation';
import { getChapter } from '@/lib/data';
import { QuizClient } from '@/components/lessons/quiz-client';

export function generateStaticParams() {
  const { chapters } = require('@/lib/data');
  return chapters.map((chapter: { slug: string }) => ({
    slug: chapter.slug,
  }));
}

export default function QuizPage({ params }: { params: { slug: string } }) {
  const chapter = getChapter(params.slug);

  if (!chapter) {
    notFound();
  }

  return <QuizClient chapter={chapter} />;
}
