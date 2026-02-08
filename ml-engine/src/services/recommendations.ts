/**
 * Recommendation Service
 * Scores and ranks memes based on detected emotions
 */

interface MemeEmotionMap {
  [emotion: string]: number;
}

interface Meme {
  id: string;
  title: string;
  url: string;
  emotions: MemeEmotionMap;
  rating: number;
  tags?: string[];
}

interface ScoredMeme extends Meme {
  recommendationScore: number;
  matchBreakdown: {
    emotionMatch: number;
    ratingBoost: number;
  };
}

const EMOTIONS = ['happy', 'sad', 'angry', 'surprised', 'disgusted', 'fearful', 'neutral'];

const WEIGHTS = {
  emotionMatch: 0.7,
  rating: 0.3,
};

export class RecommendationEngine {
  /**
   * Calculate similarity between detected emotions and meme emotions
   */
  static calculateEmotionMatch(
    detectedScores: number[],
    memeEmotions: MemeEmotionMap
  ): number {
    let totalScore = 0;

    EMOTIONS.forEach((emotion, index) => {
      const detectedConfidence = detectedScores[index] || 0;
      const memeRelevance = memeEmotions[emotion] || 0;
      totalScore += detectedConfidence * memeRelevance;
    });

    return Math.min(totalScore, 1);
  }

  /**
   * Normalize meme rating to 0-1 scale
   */
  static getRatingBoost(rating: number): number {
    return Math.min(rating / 5, 1);
  }

  /**
   * Score a single meme
   */
  static scoreMeme(
    emotionScores: number[],
    meme: Meme
  ): ScoredMeme {
    const emotionMatch = this.calculateEmotionMatch(emotionScores, meme.emotions);
    const ratingBoost = this.getRatingBoost(meme.rating);

    const recommendationScore =
      emotionMatch * WEIGHTS.emotionMatch +
      ratingBoost * WEIGHTS.rating;

    return {
      ...meme,
      recommendationScore: Math.min(recommendationScore, 1),
      matchBreakdown: {
        emotionMatch,
        ratingBoost,
      },
    };
  }

  /**
   * Score and rank multiple memes
   */
  static rankMemes(
    emotionScores: number[],
    memes: Meme[]
  ): ScoredMeme[] {
    const scoredMemes = memes.map((meme) =>
      this.scoreMeme(emotionScores, meme)
    );

    return scoredMemes.sort(
      (a, b) => b.recommendationScore - a.recommendationScore
    );
  }

  /**
   * Get top N recommendations
   */
  static getTopRecommendations(
    emotionScores: number[],
    memes: Meme[],
    limit: number = 10
  ): ScoredMeme[] {
    const ranked = this.rankMemes(emotionScores, memes);
    return ranked.slice(0, limit);
  }

  /**
   * Filter memes by emotion relevance
   */
  static filterByEmotionRelevance(
    memes: Meme[],
    emotion: string,
    minRelevance: number = 0.3
  ): Meme[] {
    return memes.filter(
      (meme) => (meme.emotions[emotion] || 0) >= minRelevance
    );
  }
}

export default RecommendationEngine;
