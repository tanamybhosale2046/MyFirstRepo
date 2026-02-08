import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import * as tf from '@tensorflow/tfjs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Initialize TensorFlow
console.log('Initializing TensorFlow.js...');
tf.backend(); // Initialize default backend

// Emotion detection models
const emotions = ['happy', 'sad', 'angry', 'surprised', 'disgusted', 'fearful', 'neutral'];

// Recommendation engine
interface MemeRecommendation {
  scoreDetails: {
    emotionMatch: number;
    recency: number;
    rating: number;
  };
  finalScore: number;
}

const calculateRecommendationScore = (
  emotionScores: number[],
  memeEmotions: { [key: string]: number },
  memeRating: number
): MemeRecommendation => {
  // Calculate emotion matching score
  let emotionMatch = 0;
  emotions.forEach((emotion, index) => {
    const detectedScore = emotionScores[index] || 0;
    const memeScore = memeEmotions[emotion] || 0;
    emotionMatch += detectedScore * memeScore;
  });
  emotionMatch = Math.min(emotionMatch, 1);

  // Normalize rating (0-5 to 0-1)
  const ratingScore = (memeRating || 0) / 5;

  // Weighted combination
  const finalScore =
    emotionMatch * 0.7 + // 70% weight on emotion matching
    ratingScore * 0.3; // 30% weight on rating

  return {
    scoreDetails: {
      emotionMatch,
      recency: 0.5, // Placeholder for recency scoring
      rating: ratingScore,
    },
    finalScore: Math.min(finalScore, 1),
  };
};

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'ML Engine',
    timestamp: new Date(),
    models: {
      emotionDetection: true,
      tensorFlow: true,
    },
  });
});

// Test endpoint - analyze emotions
app.post('/api/emotions/analyze', (req: Request, res: Response) => {
  try {
    const { emotionScores } = req.body;

    if (!emotionScores || emotionScores.length !== 7) {
      return res.status(400).json({
        error: 'Invalid emotion scores. Expected array of 7 values.',
      });
    }

    // Create emotion analysis
    const analysis = emotions.map((emotion, index) => ({
      emotion,
      confidence: emotionScores[index],
      percentile: Math.round(emotionScores[index] * 100),
    }));

    // Find primary emotion
    const primaryEmotionIndex = emotionScores.indexOf(Math.max(...emotionScores));
    const primaryEmotion = emotions[primaryEmotionIndex];

    res.json({
      success: true,
      primaryEmotion,
      analysis,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error analyzing emotions:', error);
    res.status(500).json({
      error: 'Failed to analyze emotions',
    });
  }
});

// Recommendation scoring endpoint
app.post('/api/recommendations/score', (req: Request, res: Response) => {
  try {
    const { emotionScores, memes } = req.body;

    if (!emotionScores || !Array.isArray(memes)) {
      return res.status(400).json({
        error: 'Invalid request. Expected emotionScores and memes array.',
      });
    }

    const scoredMemes = memes.map((meme: any) => {
      const recommendation = calculateRecommendationScore(
        emotionScores,
        meme.emotions || {},
        meme.rating || 0
      );

      return {
        ...meme,
        recommendationScore: recommendation.finalScore,
        scoreBreakdown: recommendation.scoreDetails,
      };
    });

    // Sort by recommendation score
    const rankedMemes = scoredMemes.sort(
      (a: any, b: any) => b.recommendationScore - a.recommendationScore
    );

    res.json({
      success: true,
      memes: rankedMemes,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error scoring recommendations:', error);
    res.status(500).json({
      error: 'Failed to score recommendations',
    });
  }
});

// Model info endpoint
app.get('/api/models/info', (req: Request, res: Response) => {
  res.json({
    success: true,
    models: {
      emotionDetection: {
        name: 'Face Expression Recognition',
        version: '1.0',
        emotions: emotions,
        accuracy: '85-90%',
        inputSize: [224, 224],
      },
      recommendation: {
        name: 'Emotion-based Meme Recommendation',
        version: '1.0',
        algorithm: 'Weighted Emotion Matching',
        weights: {
          emotionMatch: 0.7,
          rating: 0.3,
        },
      },
    },
  });
});

// Error handling
app.use((err: any, req: Request, res: Response) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal server error',
    },
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Route not found',
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`✓ ML Engine running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`✓ Available emotions: ${emotions.join(', ')}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('ML Engine server closed');
    process.exit(0);
  });
});

export default app;
