'use client';
import { useState } from 'react';
import { generateQuizAction, textToSpeechAction } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Loader, Volume2, ArrowRight } from 'lucide-react';

type Question = {
  question: string;
  options: string[];
  answer: string;
};

export default function QuizPage() {
  const [paragraph, setParagraph] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState<string | null>(null);

  const handleGenerateQuiz = async () => {
    if (!paragraph) return;
    setIsLoading(true);
    setQuestions([]);
    setShowScore(false);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    try {
      const result = await generateQuizAction(paragraph);
      setQuestions(result.questions);
    } catch (error) {
      console.error('Error generating quiz:', error);
    }
    setIsLoading(false);
  };

  const handlePlayAudio = async (text: string) => {
    if (isSpeaking === text) return;
    setIsSpeaking(text);
    try {
        const { audio } = await textToSpeechAction(text);
        const audioEl = new Audio(audio);
        audioEl.play();
        audioEl.onended = () => setIsSpeaking(null);
    } catch(e) {
        console.error('Error playing audio', e);
        setIsSpeaking(null);
    }
  }

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calculate score
      let correctAnswers = 0;
      questions.forEach((q, index) => {
        if (userAnswers[index] === q.answer) {
          correctAnswers++;
        }
      });
      setScore(correctAnswers);
      setShowScore(true);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Generate a Quiz
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-muted-foreground">
          Paste any paragraph and our AI will create a quiz for you.
        </p>
      </div>

      {!questions.length && !isLoading && (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Enter Your Text</CardTitle>
                <CardDescription>Paste the text you want to be quizzed on below.</CardDescription>
            </CardHeader>
          <CardContent>
            <Textarea
              value={paragraph}
              onChange={(e) => setParagraph(e.target.value)}
              placeholder="Paste your paragraph here..."
              rows={10}
            />
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerateQuiz} disabled={isLoading || !paragraph.trim()}>
              {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
              Generate Quiz
            </Button>
          </CardFooter>
        </Card>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center text-center p-8">
          <Loader className="h-16 w-16 text-primary animate-spin mb-4" />
          <h2 className="font-headline text-2xl font-semibold">Generating your quiz...</h2>
          <p className="mt-2 max-w-md text-muted-foreground">
            Our AI is hard at work. This might take a moment.
          </p>
        </div>
      )}

      {questions.length > 0 && !showScore && (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">{currentQuestion.question}</CardTitle>
                <CardDescription>Question {currentQuestionIndex + 1} of {questions.length}</CardDescription>
            </CardHeader>
          <CardContent>
            <RadioGroup onValueChange={handleAnswerSelect} value={userAnswers[currentQuestionIndex]}>
              {currentQuestion.options.map((option, i) => (
                <div key={i} className="flex items-center space-x-3 space-y-0 rounded-md border p-4 transition-all hover:bg-accent/50 has-[:checked]:bg-accent has-[:checked]:text-accent-foreground">
                    <RadioGroupItem value={option} id={`option-${i}`} />
                    <Label htmlFor={`option-${i}`} className="font-normal w-full cursor-pointer">{option}</Label>
                    <Button variant="ghost" size="icon" onClick={() => handlePlayAudio(option)} disabled={isSpeaking === option}>
                        <Volume2 className={`h-5 w-5 ${isSpeaking === option ? 'text-primary' : ''}`} />
                    </Button>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter>
          <Button onClick={handleNextQuestion} disabled={!userAnswers[currentQuestionIndex]} className="w-full">
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          </CardFooter>
        </Card>
      )}

      {showScore && (
        <Card className="max-w-2xl mx-auto text-center">
             <CardHeader>
                <CardTitle className="font-headline text-4xl">Quiz Complete!</CardTitle>
                <CardDescription className="text-lg">Here's how you did.</CardDescription>
            </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">
              {score} / {questions.length}
            </p>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button onClick={() => setQuestions([])} className="w-full">Create a new quiz</Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
