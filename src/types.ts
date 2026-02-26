export type GradeLevel = 'elementary' | 'middle' | 'high';

export interface MathStep {
  stepNumber: number;
  title: string;
  explanation: string;
  formula: string;
  visualType: 'algebra' | 'geometry' | 'graph' | 'calculation';
  visualData?: any;
}

export interface MathProblem {
  originalProblem: string;
  steps: MathStep[];
  finalAnswer: string;
}

export type AppState = 'home' | 'settings' | 'camera' | 'cropping' | 'analyzing' | 'solving' | 'completed';
