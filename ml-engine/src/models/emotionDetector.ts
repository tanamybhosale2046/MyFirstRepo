/**
 * Emotion Detection Service
 * Handles emotion classification and confidence scoring
 */

const EMOTIONS = ['happy', 'sad', 'angry', 'surprised', 'disgusted', 'fearful', 'neutral'];

interface EmotionPrediction {
  emotion: string;
  confidence: number;
  percentile: number;
}

export class EmotionDetector {
  /**
   * Normalize emotion scores to sum to 1
   */
  static normalizeScores(scores: number[]): number[] {
    const sum = scores.reduce((a, b) => a + b, 0);
    return scores.map((score) => (sum > 0 ? score / sum : 0));
  }

  /**
   * Analyze raw emotion scores
   */
  static analyze(scores: number[]): EmotionPrediction[] {
    if (scores.length !== EMOTIONS.length) {
      throw new Error(`Expected ${EMOTIONS.length} emotion scores`);
    }

    const normalizedScores = this.normalizeScores(scores);

    return EMOTIONS.map((emotion, index) => ({
      emotion,
      confidence: normalizedScores[index],
      percentile: Math.round(normalizedScores[index] * 100),
    })).sort((a, b) => b.confidence - a.confidence);
  }

  /**
   * Get primary emotion with confidence threshold
   */
  static getPrimaryEmotion(scores: number[], threshold: number = 0.1): string | null {
    const normalized = this.normalizeScores(scores);
    const maxIndex = normalized.indexOf(Math.max(...normalized));
    const maxScore = normalized[maxIndex];

    return maxScore >= threshold ? EMOTIONS[maxIndex] : null;
  }

  /**
   * Detect compound emotions (multiple emotions above threshold)
   */
  static getCompoundEmotions(scores: number[], threshold: number = 0.2): string[] {
    const normalized = this.normalizeScores(scores);
    return EMOTIONS.filter((_, index) => normalized[index] >= threshold);
  }
}

export default EmotionDetector;
