import type { LucideIcon } from 'lucide-react';

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string; // Optional explanation for the answer
};

// Added type for life cycle steps
export type LifeCycleStep = {
  stepNumber: number;
  icon: LucideIcon; // Lucide icon component
  title: string;
  description: string;
  color?: string; // Optional Tailwind color class (e.g., 'text-green-500')
};

export type PlantGroupDetailsData = {
  introduction: string; // Expanded summary (2-3 paragraphs)
  anatomy: string; // Description of body structure, vascular tissue, size, form, specializations
  reproduction: string; // Keep the original text description for reference or alternative view
  lifeCycleSteps: LifeCycleStep[]; // Array of life cycle steps for the visual timeline
  ecology: {
    distribution: string; // Where they are found and why
    ecologicalFunctions: string[]; // e.g., moisture retention, soil formation
  };
  importance: string; // Role in succession, medicinal uses, cultural significance
  curiosities: string[]; // List of 3-5 interesting facts
  quiz: QuizQuestion[]; // Array of 3 mini-quiz questions
};

export type PlantGroupData = {
  id: string;
  commonName: string;
  scientificName: string;
  description: string; // Short initial description
  image: string;
  imageHint: string;
  vascular: boolean;
  seeds: boolean;
  flowers: boolean;
  fruits: boolean;
  reproductionType: 'Esporos' | 'Sementes';
  waterForReproduction: boolean;
  dominantPhase: 'Gametófito' | 'Esporófito';
  habitat: string;
  details: PlantGroupDetailsData; // Contains nested details including lifeCycleSteps
};
