import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Share2, Loader } from 'lucide-react';

interface Meme {
  id: string;
  title: string;
  url: string;
  relevance: number;
  emotion: string;
}

interface MemeCarouselProps {
  memes: Meme[];
  isLoading: boolean;
  currentEmotion: string | null;
}

const MemeCarousel: React.FC<MemeCarouselProps> = ({ memes, isLoading, currentEmotion }) => {
  const [feedback, setFeedback] = useState<{ [key: string]: boolean }>({});

  const handleFeedback = async (memeId: string, helpful: boolean) => {
    setFeedback({ ...feedback, [memeId]: helpful });

    try {
      await fetch(`${process.env.REACT_APP_API_URL}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          memeId,
          emotion: currentEmotion || 'neutral',
          helpful,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error('Error submitting feedback:', error);
    }
  };

  const handleShare = (meme: Meme) => {
    if (navigator.share) {
      navigator.share({
        title: meme.title,
        text: `Check out this meme for "${meme.emotion}" emotion!`,
        url: meme.url,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(meme.url);
      alert('Meme link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-8 h-8 text-purple-400 animate-spin" />
      </div>
    );
  }

  if (memes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">
          No memes found. Start by detecting an emotion!
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-6 min-w-max">
        {memes.map((meme) => (
          <div
            key={meme.id}
            className="flex-shrink-0 w-80 bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-purple-500 transition-colors"
          >
            {/* Meme Image */}
            <div className="relative w-full h-64 bg-gray-900 overflow-hidden">
              <img
                src={meme.url}
                alt={meme.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
              <div className="absolute top-2 right-2 bg-black bg-opacity-70 px-3 py-1 rounded-full text-sm text-white font-semibold">
                {Number.isFinite(meme.relevance) ? `${Math.round(meme.relevance * 100)}%` : '—'}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4">
              <p className="text-white font-semibold line-clamp-2 mb-3">
                {meme.title}
              </p>

              {/* Emotion Tag */}
              <div className="mb-4">
                <span className="inline-block bg-purple-600 bg-opacity-50 text-purple-200 text-xs px-3 py-1 rounded-full">
                  {meme.emotion}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleFeedback(meme.id, true)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded transition-colors ${
                    feedback[meme.id] === true
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  title="Helpful"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm">Helpful</span>
                </button>
                <button
                  onClick={() => handleFeedback(meme.id, false)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded transition-colors ${
                    feedback[meme.id] === false
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  title="Not helpful"
                >
                  <ThumbsDown className="w-4 h-4" />
                  <span className="text-sm">Not helpful</span>
                </button>
                <button
                  onClick={() => handleShare(meme)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemeCarousel;
