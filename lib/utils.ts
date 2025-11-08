import questionsData from '@/data/questions.json';

export type Category = {
  id: number;
  name: string;
  questions: Array<{ q: string; a: string }>;
};

export type Question = {
  q: string;
  a: string;
};

export function getCategories(): Category[] {
  return questionsData.categories;
}

export function getCategoryById(id: number): Category | undefined {
  return questionsData.categories.find(cat => cat.id === id);
}

export function getRandomQuestion(
  questions: Question[],
  usedIndices: number[]
): { question: Question | null; index: number } {
  const availableIndices = questions
    .map((_, index) => index)
    .filter(index => !usedIndices.includes(index));

  if (availableIndices.length === 0) {
    return { question: null, index: -1 };
  }

  const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
  return { question: questions[randomIndex], index: randomIndex };
}

export function openTestWindow(categoryId: number): Window | null {
  const width = 800;
  const height = 600;
  const left = (window.screen.width - width) / 2;
  const top = (window.screen.height - height) / 2;

  const features = [
    `width=${width}`,
    `height=${height}`,
    `left=${left}`,
    `top=${top}`,
    'menubar=no',
    'toolbar=no',
    'location=no',
    'status=no',
    'resizable=yes',
    'scrollbars=yes',
  ].join(',');

  return window.open(`/test/${categoryId}`, '_blank', features);
}

