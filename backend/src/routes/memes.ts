import { Router, Request, Response } from 'express';
import Meme from '../models/Meme';
import Feedback from '../models/Feedback';
import https from 'https';

const router = Router();
const IMGFLIP_URL = 'https://api.imgflip.com/get_memes';
const MEME_CACHE_TTL_MS = 10 * 60 * 1000;
let memeCache: { ts: number; memes: Array<{ id: string; name: string; url: string }> } | null = null;

const fetchOnlineMemes = () => new Promise<Array<{ id: string; name: string; url: string }>>((resolve, reject) => {
  if (memeCache && Date.now() - memeCache.ts < MEME_CACHE_TTL_MS) {
    resolve(memeCache.memes);
    return;
  }

  https.get(IMGFLIP_URL, (res) => {
    let raw = '';
    res.on('data', (chunk) => {
      raw += chunk;
    });
    res.on('end', () => {
      try {
        const parsed = JSON.parse(raw);
        if (!parsed?.success || !parsed?.data?.memes) {
          reject(new Error('Invalid meme API response'));
          return;
        }
        const memes = parsed.data.memes.map((m: any) => ({
          id: m.id,
          name: m.name,
          url: m.url,
        }));
        memeCache = { ts: Date.now(), memes };
        resolve(memes);
      } catch (err) {
        reject(err);
      }
    });
  }).on('error', reject);
});

const pickMemeForEmotion = (emotion: string, memes: Array<{ id: string; name: string; url: string }>) => {
  const keywords: Record<string, string[]> = {
    happy: ['happy', 'smile', 'success', 'party', 'win', 'yay'],
    sad: ['sad', 'cry', 'alone', 'blue', 'tears', 'pain'],
    angry: ['angry', 'rage', 'mad', 'furious', 'grumpy'],
    surprised: ['surprise', 'shocked', 'wow', 'unexpected'],
    fearful: ['fear', 'scared', 'panic', 'anxiety'],
    disgusted: ['disgust', 'gross', 'ew', 'yuck'],
    neutral: ['meh', 'ok', 'fine'],
  };
  const list = keywords[emotion] || [];
  const candidates = memes.filter((m) =>
    list.some((k) => m.name.toLowerCase().includes(k))
  );
  const pool = candidates.length > 0 ? candidates : memes;
  return pool[Math.floor(Math.random() * pool.length)];
};

// Get meme recommendations based on detected emotions
router.post('/recommendations', async (req: Request, res: Response) => {
  try {
    const { emotions } = req.body;

    if (!emotions || !Array.isArray(emotions)) {
      return res.status(400).json({
        error: 'Invalid emotion data. Expected array of emotion objects.',
      });
    }

    const topEmotion = emotions
      .slice()
      .sort((a: any, b: any) => (b.confidence || 0) - (a.confidence || 0))[0]?.emotion
      ?.toLowerCase();

    let feedbackByMeme: Record<string, { helpful: number; unhelpful: number }> = {};
    if (topEmotion) {
      const stats = await Feedback.aggregate([
        { $match: { emotion: topEmotion } },
        {
          $group: {
            _id: { memeId: '$memeId', helpful: '$helpful' },
            count: { $sum: 1 },
          },
        },
      ]);

      feedbackByMeme = stats.reduce((acc: any, row: any) => {
        const id = row._id.memeId.toString();
        acc[id] = acc[id] || { helpful: 0, unhelpful: 0 };
        if (row._id.helpful) acc[id].helpful += row.count;
        else acc[id].unhelpful += row.count;
        return acc;
      }, {});
    }

    // Score memes based on emotion matching
    const memes = await Meme.find().limit(20);

    const scoredMemes = memes.map((meme) => {
      let relevanceScore = 0;
      let matchedEmotion = '';

      emotions.forEach((emotionData: any) => {
        const emotion = emotionData.emotion.toLowerCase();
        const confidence = emotionData.confidence || 0;
        const memeScore = meme.emotions[emotion] || 0;

        const score = confidence * memeScore;
        if (score > relevanceScore) {
          relevanceScore = score;
          matchedEmotion = emotionData.emotion;
        }
      });

      const feedbackStats = feedbackByMeme[meme._id.toString()];
      let feedbackMultiplier = 1;
      if (feedbackStats) {
        const total = feedbackStats.helpful + feedbackStats.unhelpful;
        const helpfulRate = total > 0 ? feedbackStats.helpful / total : 0.5;
        feedbackMultiplier = 0.7 + helpfulRate * 0.6; // 0.7 - 1.3
      }

      return {
        id: meme._id.toString(),
        title: meme.title,
        url: meme.url,
        emotion: matchedEmotion,
        relevance: Math.min(relevanceScore * feedbackMultiplier, 1),
        rating: meme.rating,
      };
    });

    // Sort by relevance score
    const topMemes = scoredMemes
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, 10);

    res.json({
      success: true,
      memes: topMemes,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({
      error: 'Failed to fetch recommendations',
    });
  }
});

// Get an online meme based on emotion
router.get('/online', async (req: Request, res: Response) => {
  try {
    const emotion = (req.query.emotion as string | undefined)?.toLowerCase();
    if (!emotion) {
      return res.status(400).json({
        error: 'Missing emotion query param',
      });
    }

    const memes = await fetchOnlineMemes();
    const selected = pickMemeForEmotion(emotion, memes);

    return res.json({
      success: true,
      meme: {
        id: `online-${selected.id}`,
        title: selected.name,
        url: selected.url,
        emotion,
        relevance: 1,
      },
      source: 'imgflip',
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error fetching online meme:', error);
    return res.status(500).json({
      error: 'Failed to fetch online meme',
    });
  }
});

// Get all memes
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, emotion, limit = 10, skip = 0 } = req.query;

    let query: any = {};

    if (category) {
      query.category = category;
    }

    if (emotion) {
      const emotionKey = emotion as string;
      query[`emotions.${emotionKey}`] = { $gt: 0 };
    }

    const memes = await Meme.find(query)
      .limit(parseInt(limit as string))
      .skip(parseInt(skip as string))
      .sort({ rating: -1 });

    const total = await Meme.countDocuments(query);

    res.json({
      success: true,
      data: memes,
      pagination: {
        total,
        limit: parseInt(limit as string),
        skip: parseInt(skip as string),
      },
    });
  } catch (error) {
    console.error('Error fetching memes:', error);
    res.status(500).json({
      error: 'Failed to fetch memes',
    });
  }
});

// Get meme by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const meme = await Meme.findById(req.params.id);

    if (!meme) {
      return res.status(404).json({
        error: 'Meme not found',
      });
    }

    res.json({
      success: true,
      data: meme,
    });
  } catch (error) {
    console.error('Error fetching meme:', error);
    res.status(500).json({
      error: 'Failed to fetch meme',
    });
  }
});

// Create meme (admin only)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, url, category, emotions, tags } = req.body;

    const meme = new Meme({
      title,
      url,
      category: category || [],
      emotions: emotions || {},
      tags: tags || [],
    });

    await meme.save();

    res.status(201).json({
      success: true,
      data: meme,
    });
  } catch (error) {
    console.error('Error creating meme:', error);
    res.status(500).json({
      error: 'Failed to create meme',
    });
  }
});

export default router;
