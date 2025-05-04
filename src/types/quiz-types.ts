
export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
  category?: 'Briófitas' | 'Pteridófitas' | 'Gimnospermas' | 'Angiospermas' | 'Geral'; // Optional category
};
