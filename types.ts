export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface GroundingMetadata {
  groundingChunks?: GroundingChunk[];
}

export interface PillarResponse {
  pillars: string[];
}

export interface VariationResponse {
  variations: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface CourseModule {
  title: string;
  content: string; // Markdown supported
  imageSeed: string;
  chart?: {
    title: string;
    type: 'bar' | 'line' | 'pie';
    data: ChartDataPoint[];
  };
}

export interface CourseContent {
  title: string;
  description: string;
  themeColor: 'indigo' | 'emerald' | 'rose' | 'amber' | 'blue' | 'slate';
  modules: CourseModule[];
  quiz: QuizQuestion[];
}

export interface AppState {
  step: 'input' | 'pillars' | 'variations' | 'course';
  topic: string;
  pillars: string[];
  selectedPillar: string | null;
  variations: string[];
  selectedVariation: string | null;
  course: CourseContent | null;
  groundingMetadata: GroundingMetadata | null;
  isLoading: boolean;
  error: string | null;
}
