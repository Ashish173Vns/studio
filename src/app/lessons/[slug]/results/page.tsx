import { getChapter } from "@/lib/data";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { QuizResults } from "@/components/lessons/quiz-results";
import { Skeleton } from "@/components/ui/skeleton";

function ResultsSkeleton() {
    return (
      <div className="space-y-8">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

export default function ResultsPage({ params }: { params: { slug: string } }) {
    const chapter = getChapter(params.slug);

    if (!chapter) {
        notFound();
    }

    return (
        <div className="container max-w-4xl py-12">
            <Suspense fallback={<ResultsSkeleton />}>
                <QuizResults questions={chapter.quiz.questions} chapterSlug={params.slug} />
            </Suspense>
        </div>
    );
}
