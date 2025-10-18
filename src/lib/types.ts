
export type Question = {
  id: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export type LessonContent = {
  type: 'paragraph' | 'list' | 'subtitle';
  content: string | string[];
};

export type Chapter = {
  slug: string;
  title: string;
  description: string;
  imageId: string;
  lesson: {
    title: string;
    content: LessonContent[];
  };
  quiz: {
    title: string;
    questions: Question[];
  };
};
