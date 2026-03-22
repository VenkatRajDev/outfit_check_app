// 1. Clothing Item
export interface DetectedClothingItem {
    type: string;
    description: string;
    confidence: number; // 0 - 1
    attributes: Record<string, string | number | boolean | null>;
}

// 2. Colors
export interface DetectedColors {
    primary: string | null;
    secondary: string | null;
    palette: string[];
}

// 3. Style Category
export interface StyleCategory {
    main: string | null;
    subStyle: string | null;
}

// 4. Visual Assessment
export interface VisualAssessment {
    looksGood: string[];
    fitRating: number; // 0 - 10
}

// 5. Age Suitability
export interface AgeSuitability {
    recommendedAgeRange: string | null;
    versatility: string | null;
}

// 6. Suitability Scores (Dynamic)
export type SuitabilityScores = Record<string, number>; // 0 - 10

// 7. Matching Suggestions (Dynamic)
export type MatchingSuggestions = Record<string, string[]>;

// 8. Confidence Levels
export interface ConfidenceLevels {
    clothingDetection: number; // 0 - 1
    colorAccuracy: number;     // 0 - 1
    stylePrediction: number;   // 0 - 1
}

// 9. Overall Rating
export interface OverallRating {
    score: number; // 0 - 10
    verdict: string | null;
}

// 10. Metadata
export interface Metadata {
    analyzedAt: string; // ISO date string
    aiModel: "outfit-analysis-v1";
}

// 11. Main Response Type
export interface AnalysisResultType {
    detectedClothing: DetectedClothingItem[];
    detectedColors: DetectedColors;
    styleCategory: StyleCategory;
    visualAssessment: VisualAssessment;
    ageSuitability: AgeSuitability;
    suitabilityScores: SuitabilityScores;
    improvementTips: string[];
    matchingSuggestions: MatchingSuggestions;
    occasionSuitability: string[];
    confidenceLevels: ConfidenceLevels;
    overallRating: OverallRating;
    metadata: Metadata;
}