"use server";

import { generateQuiz } from "@/ai/flows/generate-quiz-flow";
import { textToSpeech } from "@/ai/flows/text-to-speech-flow";

export async function generateQuizAction(paragraph: string) {
    return await generateQuiz({ paragraph });
}

export async function textToSpeechAction(text: string) {
    return await textToSpeech({ text });
}
