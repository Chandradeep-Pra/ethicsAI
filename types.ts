
export interface AnalysisResult {
  category: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  summary: string;
  entities: {
    names: string[];
    dates: string[];
    locations: string[];
  };
  riskScore: number;
}

export enum SlideId {
  Problem = 1,
  Solution = 2,
  Value = 3
}
