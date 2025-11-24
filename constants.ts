import { Lesson, LessonType, Product } from './types';

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'Foundation of Truth',
    description: 'What does it mean to stand on biblical truth?',
    locked: false,
    completed: false,
    xpReward: 50,
    steps: [
      {
        type: LessonType.READING,
        content: "A Biblical Man builds his house on the rock. The world offers shifting sands of opinion, but Scripture offers the solid ground of God's nature. Truth is not relative; it is a person: Jesus Christ.",
      },
      {
        type: LessonType.QUIZ,
        content: "According to Matthew 7, a wise man builds his house on:",
        options: ["The Sand", "The Rock", "The Grass", "The Hill"],
        correctAnswer: "The Rock",
        explanation: "Jesus compares hearing His words and doing them to building on a rock (Matthew 7:24)."
      },
      {
        type: LessonType.ARRANGE,
        content: "Reassemble this core verse (John 8:32):",
        options: ["the", "truth", "know", "shall", "you", "and", "truth", "free", "set", "you", "the", "shall"],
        correctOrder: ["And", "you", "shall", "know", "the", "truth", "and", "the", "truth", "shall", "make", "you", "free"],
      }
    ]
  },
  {
    id: '2',
    title: 'The Role of Protector',
    description: 'Understanding the mandate to guard the heart.',
    locked: true,
    completed: false,
    xpReward: 60,
    steps: [
      {
        type: LessonType.READING,
        content: "Adam was placed in the garden to work it and keep it. The Hebrew word for 'keep' (shamar) means to guard or protect. A man's primary spiritual job is to guard the spiritual integrity of his domain.",
      },
      {
        type: LessonType.QUIZ,
        content: "What is the Hebrew word for 'keep' or 'guard'?",
        options: ["Shamar", "Shalom", "Kabod", "Hesed"],
        correctAnswer: "Shamar",
        explanation: "Shamar implies a fierce defense, like a watchman on a wall."
      }
    ]
  },
  {
    id: '3',
    title: 'Discipline & Self-Control',
    description: 'Mastering the flesh to serve the Spirit.',
    locked: true,
    completed: false,
    xpReward: 70,
    steps: [
        {
            type: LessonType.READING,
            content: "A man without self-control is like a city broken into and left without walls (Proverbs 25:28). Discipline is not punishment; it is training for righteousness."
        }
    ]
  },
  {
    id: '4',
    title: 'Servant Leadership',
    description: 'Leading by dying to self.',
    locked: true,
    completed: false,
    xpReward: 80,
    steps: [
        {
            type: LessonType.READING,
            content: "The world says lead from the top. Jesus says the greatest among you shall be your servant. True biblical masculinity is using strength to serve, not to dominate."
        }
    ]
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: "The Biblical Man's Field Guide",
    description: "A tactical guide to spiritual warfare and daily living.",
    type: "BOOK",
    price: "$24.99",
    imageColor: "bg-amber-700"
  },
  {
    id: 'p2',
    title: "Iron Sharpens Iron Mastermind",
    description: "Join a cohort of men dedicated to growth.",
    type: "COURSE",
    price: "$99.00/mo",
    imageColor: "bg-slate-700"
  },
  {
    id: 'p3',
    title: "Warrior's Prayer Journal",
    description: "Structured journal for tracking prayers and answers.",
    type: "MERCH",
    price: "$19.99",
    imageColor: "bg-blue-800"
  }
];

export const DAILY_VERSE = {
  reference: "1 Corinthians 16:13",
  text: "Be on your guard; stand firm in the faith; be courageous; be strong."
};
