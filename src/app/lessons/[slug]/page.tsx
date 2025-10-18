import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getChapter } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, List } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function generateStaticParams() {
  const { chapters } = require('@/lib/data');
  return chapters.map((chapter: { slug: string }) => ({
    slug: chapter.slug,
  }));
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const chapter = getChapter(params.slug);

  if (!chapter) {
    notFound();
  }

  return (
    <div className="container max-w-4xl py-12 md:py-16">
      <Card className="overflow-hidden shadow-lg">
        <CardHeader className="bg-muted/30 p-8">
          <p className="text-sm font-medium text-primary">Lesson</p>
          <CardTitle className="font-headline text-4xl md:text-5xl mt-1">
            {chapter.lesson.title}
          </CardTitle>
          <CardDescription className="text-lg mt-2">
            {chapter.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 prose prose-lg max-w-none prose-p:text-foreground/90 prose-li:text-foreground/90">
          {chapter.lesson.content.map((item, index) => {
            if (item.type === 'paragraph') {
              return <p key={index}>{item.content}</p>;
            }
            if (item.type === 'subtitle') {
              return <h3 key={index} className="font-headline text-2xl mt-8 mb-4">{item.content}</h3>;
            }
            if (item.type === 'list' && Array.isArray(item.content)) {
              return (
                <ul key={index}>
                  {item.content.map((listItem, i) => (
                    <li key={i} className="flex items-start">
                        <Check className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                        <span>{listItem}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </CardContent>
      </Card>
      <div className="mt-8 text-center">
        <Button asChild size="lg">
          <Link href={`/lessons/${params.slug}/quiz`}>
            Test Your Knowledge
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
