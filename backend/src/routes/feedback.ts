import { Router, Request, Response } from 'express';
import Feedback from '../models/Feedback';

const router = Router();

// Submit feedback
router.post('/', async (req: Request, res: Response) => {
  try {
    const { memeId, emotion, helpful, feedback: feedbackText } = req.body;

    if (!memeId || !emotion || helpful === undefined) {
      return res.status(400).json({
        error: 'Missing required fields: memeId, emotion, helpful',
      });
    }

    const feedback = new Feedback({
      memeId,
      emotion: emotion.toLowerCase(),
      helpful,
      feedback: feedbackText,
      userAgent: req.headers['user-agent'],
    });

    await feedback.save();

    res.status(201).json({
      success: true,
      message: 'Feedback recorded successfully',
      data: feedback,
    });
  } catch (error) {
    console.error('Error recording feedback:', error);
    res.status(500).json({
      error: 'Failed to record feedback',
    });
  }
});

// Get feedback statistics
router.get('/stats/:emotion', async (req: Request, res: Response) => {
  try {
    const { emotion } = req.params;

    const stats = await Feedback.aggregate([
      {
        $match: {
          emotion: emotion.toLowerCase(),
        },
      },
      {
        $group: {
          _id: '$helpful',
          count: { $sum: 1 },
        },
      },
    ]);

    const helpful = stats.find((s) => s._id === true)?.count || 0;
    const unhelpful = stats.find((s) => s._id === false)?.count || 0;
    const total = helpful + unhelpful;

    res.json({
      success: true,
      emotion,
      stats: {
        helpful,
        unhelpful,
        total,
        helpfulPercentage: total > 0 ? (helpful / total) * 100 : 0,
      },
    });
  } catch (error) {
    console.error('Error fetching feedback stats:', error);
    res.status(500).json({
      error: 'Failed to fetch feedback statistics',
    });
  }
});

export default router;
