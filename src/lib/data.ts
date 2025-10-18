import type { Chapter } from './types';

export const chapters: Chapter[] = [
  {
    slug: 'syntax',
    title: 'Syntax',
    description: 'Learn the basic structure of English sentences.',
    imageId: 'syntax',
    lesson: {
      title: 'Understanding English Syntax',
      content: [
        {
          type: 'paragraph',
          content:
            "Syntax is the set of rules, principles, and processes that govern the structure of sentences in a given language, specifically word order and punctuation. In English, the most common sentence structure is Subject-Verb-Object (SVO).",
        },
        {
          type: 'subtitle',
          content: 'Subject-Verb-Object (SVO)',
        },
        {
          type: 'paragraph',
          content:
            'The subject is the person or thing that performs the action. The verb is the action. The object is the person or thing that receives the action.',
        },
        {
          type: 'list',
          content: [
            'Example: "The cat sat on the mat."',
            'Subject: The cat',
            'Verb: sat',
            'Object (of the preposition): the mat',
          ],
        },
        {
          type: 'paragraph',
          content:
            "Understanding this basic structure is the first step to forming clear and correct English sentences.",
        },
      ],
    },
    quiz: {
      title: 'Syntax Basics Quiz',
      questions: [
        {
          id: 1,
          questionText: 'What is the standard word order in an English declarative sentence?',
          options: ['Subject-Object-Verb', 'Verb-Subject-Object', 'Subject-Verb-Object', 'Object-Verb-Subject'],
          correctAnswer: 'Subject-Verb-Object',
          explanation: 'English typically follows a Subject-Verb-Object (SVO) word order in declarative sentences.'
        },
        {
          id: 2,
          questionText: 'In the sentence "She reads a book," what is the subject?',
          options: ['She', 'reads', 'a book', 'book'],
          correctAnswer: 'She',
          explanation: 'The subject is "She" because she is the one performing the action of reading.'
        },
        {
          id: 3,
          questionText: 'In the sentence "He quickly ran home," what is "quickly"?',
          options: ['Verb', 'Noun', 'Adjective', 'Adverb'],
          correctAnswer: 'Adverb',
          explanation: '"Quickly" is an adverb because it modifies the verb "ran," describing how he ran.'
        },
      ],
    },
  },
  {
    slug: 'articles',
    title: 'Articles',
    description: "Master the use of 'a,' 'an,' and 'the.'",
    imageId: 'articles',
    lesson: {
      title: "The Definitive Guide to Articles",
      content: [
        {
          type: 'paragraph',
          content: "Articles are words that define a noun as specific or unspecific. English has two types of articles: the definite article (the) and the indefinite articles (a/an).",
        },
        {
          type: 'subtitle',
          content: 'The Definite Article: "the"',
        },
        {
          type: 'paragraph',
          content: '"The" is used to refer to specific or particular nouns. Use "the" when the noun is unique or has been previously mentioned.',
        },
        {
          type: 'list',
          content: [
            'Example: "We went to the best restaurant in town." (Specific restaurant)',
            'Example: "I saw a movie. The movie was great." (Previously mentioned)',
          ],
        },
        {
          type: 'subtitle',
          content: 'The Indefinite Articles: "a/an"',
        },
        {
          type: 'paragraph',
          content: '"A" and "an" are used to refer to a non-specific or non-particular noun. Use "a" before words that start with a consonant sound, and "an" before words that start with a vowel sound.',
        },
        {
          type: 'list',
          content: [
            'Example: "I would like a coffee."',
            'Example: "He is an honest man." (Note: "honest" starts with a vowel sound)',
          ]
        }
      ],
    },
    quiz: {
      title: 'Quiz on Articles',
      questions: [
        {
          id: 1,
          questionText: "Which article should be used before 'university'?",
          options: ['a', 'an', 'the', 'no article'],
          correctAnswer: 'a',
          explanation: 'We use "a" because "university" starts with a "y" sound, which is a consonant sound.'
        },
        {
          id: 2,
          questionText: "Complete the sentence: 'She is looking for ___ new job.'",
          options: ['a', 'an', 'the', 'no article'],
          correctAnswer: 'a',
          explanation: '"A" is used for a non-specific job.'
        },
        {
          id: 3,
          questionText: "Complete the sentence: 'Can you pass me ___ salt?'",
          options: ['a', 'an', 'the', 'no article'],
          correctAnswer: 'the',
          explanation: '"The" is used because the speaker is referring to a specific container of salt on the table.'
        },
      ],
    },
  },
  {
    slug: 'noun',
    title: 'Nouns',
    description: 'Understand what a noun is and its different types.',
    imageId: 'noun',
    lesson: {
      title: 'The World of Nouns',
      content: [
        {
          type: 'paragraph',
          content: "A noun is a word that names a person, place, thing, or idea. Nouns are fundamental building blocks of sentences.",
        },
        {
          type: 'subtitle',
          content: 'Common vs. Proper Nouns',
        },
        {
          type: 'paragraph',
          content: "A common noun names a general person, place, thing, or idea (e.g., city, car, teacher). A proper noun names a specific person, place, or thing and is always capitalized (e.g., London, Toyota, Mr. Smith).",
        },
        {
          type: 'subtitle',
          content: 'Singular vs. Plural Nouns',
        },
        {
          type: 'paragraph',
          content: "Most nouns can be made plural to indicate more than one. Usually, this is done by adding '-s' or '-es'. However, there are many irregular plural nouns.",
        },
        {
          type: 'list',
          content: [
            'Singular: cat, box, woman',
            'Plural: cats, boxes, women (irregular)',
          ]
        }
      ],
    },
    quiz: {
      title: 'Quiz on Nouns',
      questions: [
        {
          id: 1,
          questionText: "Which of the following is a proper noun?",
          options: ['country', 'ocean', 'spain', 'Spain'],
          correctAnswer: 'Spain',
          explanation: 'Proper nouns, like the names of specific countries, are always capitalized.'
        },
        {
          id: 2,
          questionText: "What is the plural of 'child'?",
          options: ['childs', 'childes', 'children', 'childrens'],
          correctAnswer: 'children',
          explanation: '"Child" is an irregular noun, and its plural form is "children".'
        },
        {
          id: 3,
          questionText: "In 'The dog chased its tail,' how many nouns are there?",
          options: ['One', 'Two', 'Three', 'None'],
          correctAnswer: 'Two',
          explanation: 'The nouns are "dog" and "tail". "Its" is a pronoun.'
        },
      ],
    },
  },
  {
    slug: 'verb',
    title: 'Verbs',
    description: 'Explore action words and states of being.',
    imageId: 'verb',
    lesson: {
      title: 'The Power of Verbs',
      content: [
        {
          type: 'paragraph',
          content: 'A verb is a word that expresses action or a state of being. Every complete sentence must have a verb.'
        },
        {
          type: 'subtitle',
          content: 'Action Verbs'
        },
        {
          type: 'paragraph',
          content: 'Action verbs, as the name suggests, express physical or mental action. Examples include run, think, and write.'
        },
        {
          type: 'subtitle',
          content: 'Linking Verbs'
        },
        {
          type: 'paragraph',
          content: 'Linking verbs do not express action. Instead, they connect the subject of a sentence to a noun or adjective that describes or renames it. The most common linking verb is "to be" (is, am, are, was, were).'
        },
        {
          type: 'list',
          content: [
            'Example: "He is a doctor." ("is" links "He" to "doctor")',
            'Example: "The soup smells delicious." ("smells" links "soup" to "delicious")'
          ]
        }
      ]
    },
    quiz: {
      title: 'Quiz on Verbs',
      questions: [
        {
          id: 1,
          questionText: "Which word is the verb in 'The birds sing sweetly'?",
          options: ['birds', 'sing', 'sweetly', 'the'],
          correctAnswer: 'sing',
          explanation: '"Sing" is the action that the birds are performing.'
        },
        {
          id: 2,
          questionText: 'Which of the following is a linking verb?',
          options: ['jump', 'eat', 'seem', 'read'],
          correctAnswer: 'seem',
          explanation: '"Seem" is a linking verb that connects a subject to a description, as in "You seem happy."'
        },
        {
          id: 3,
          questionText: "Identify the verb tense in 'She will travel to Japan.'",
          options: ['Past', 'Present', 'Future', 'Present Perfect'],
          correctAnswer: 'Future',
          explanation: 'The use of "will" indicates the future tense.'
        }
      ]
    }
  }
];

export const getChapter = (slug: string) => {
  return chapters.find(chapter => chapter.slug === slug);
};
