
export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string; // Optional explanation for the answer
};

export type PlantGroupDetailsData = {
  introduction: string; // Expanded summary (2-3 paragraphs)
  anatomy: string; // Description of body structure, vascular tissue, size, form, specializations
  reproduction: string; // Clear description of the life cycle (gametophyte/sporophyte dominance, water dependency, phases)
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
  reproductionType: 'Esporos' | 'Sementes'; // Changed from 'reproduction'
  waterForReproduction: boolean;
  dominantPhase: 'Gametófito' | 'Esporófito';
  habitat: string;
  details: PlantGroupDetailsData; // Added nested details structure
};

