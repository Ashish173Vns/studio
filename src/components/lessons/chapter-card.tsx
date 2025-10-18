'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Chapter } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ChapterCardProps {
  chapter: Chapter;
  isCompleted: boolean;
}

export function ChapterCard({ chapter, isCompleted }: ChapterCardProps) {
  const image = PlaceHolderImages.find(p => p.id === chapter.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="relative p-0">
        {image && (
          <Link href={`/lessons/${chapter.slug}`}>
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              width={400}
              height={300}
              className="w-full object-cover aspect-video"
            />
          </Link>
        )}
        {isCompleted && (
          <Badge variant="secondary" className="absolute top-2 right-2 bg-green-100 text-green-800 border-green-200">
            <CheckCircle2 className="h-4 w-4 mr-1" />
            Completed
          </Badge>
        )}
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-2xl mb-2">
          <Link href={`/lessons/${chapter.slug}`} className="hover:text-primary transition-colors">
            {chapter.title}
          </Link>
        </CardTitle>
        <CardDescription>{chapter.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full" variant="outline">
          <Link href={`/lessons/${chapter.slug}`}>
            Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
