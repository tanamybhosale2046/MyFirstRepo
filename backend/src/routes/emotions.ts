import { Router, Request, Response } from 'express';
import Feedback from '../models/Feedback';

const router = Router();

// Get emotion statistics
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const stats = await Feedback.aggregate([
      {
        $group: {
          _id: '$emotion',
          count: { $sum: 1 },
          helpful: {
            $sum: { $cond: ['$helpful', 1, 0] },
          },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json({
      success: true,
      data: stats,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error fetching emotion stats:', error);
    res.status(500).json({
      error: 'Failed to fetch emotion statistics',
    });
  }
});

// Get emotions summary
router.get('/summary', async (req: Request, res: Response) => {
  try {
    const emotions = [
      'happy',
      'sad',
      'angry',
      'surprised',
      'disgusted',
      'fearful',
      'neutral',
    ];

    const summary = await Promise.all(
      emotions.map(async (emotion) => {
        const stats = await Feedback.aggregate([
          { $match: { emotion } },
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              helpful: {
                $sum: { $cond: ['$helpful', 1, 0] },
              },
            },
          },
        ]);

        const data = stats[0] || { total: 0, helpful: 0 };
        return {
          emotion,
          total: data.total,
          helpful: data.helpful,
          rate: data.total > 0 ? (data.helpful / data.total) * 100 : 0,
        };
      })
    );

    res.json({
      success: true,
      data: summary,
    });
  } catch (error) {
    console.error('Error fetching emotion summary:', error);
    res.status(500).json({
      error: 'Failed to fetch emotion summary',
    });
  }
});

export default router;
