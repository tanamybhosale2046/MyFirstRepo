import React from 'react';
import { Smile } from 'lucide-react';

interface Emotion {
  label: string;
  score: number;
}

interface EmotionDisplayProps {
  primaryEmotion: Emotion | null;
  allEmotions: Emotion[];
}

const EmotionDisplay: React.FC<EmotionDisplayProps> = ({
  primaryEmotion,
  allEmotions,
}) => {
  const getEmotionColor = (emotion: string): string => {
    const emotionColors: { [key: string]: string } = {
      happy: 'from-yellow-400 to-orange-500',
      sad: 'from-blue-400 to-indigo-600',
      angry: 'from-red-500 to-pink-600',
      surprised: 'from-purple-400 to-pink-500',
      disgusted: 'from-green-400 to-teal-600',
      fearful: 'from-gray-500 to-gray-700',
      neutral: 'from-gray-400 to-gray-600',
    };
    return emotionColors[emotion.toLowerCase()] || 'from-gray-400 to-gray-600';
  };

  const getEmotionEmoji = (emotion: string): string => {
    const emojis: { [key: string]: string } = {
      happy: '😊',
      sad: '😢',
      angry: '😠',
      surprised: '😮',
      disgusted: '🤢',
      fearful: '😨',
      neutral: '😐',
    };
    return emojis[emotion.toLowerCase()] || '😐';
  };

  if (!primaryEmotion && allEmotions.length === 0) {
    return (
      <div className="text-center py-8">
        <Smile className="w-12 h-12 text-gray-500 mx-auto mb-3 opacity-50" />
        <p className="text-gray-400">Waiting for camera input...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Primary Emotion */}
      {primaryEmotion && (
        <div className={`bg-gradient-to-r ${getEmotionColor(primaryEmotion.label)} p-6 rounded-lg`}>
          <div className="text-4xl mb-2">
            {getEmotionEmoji(primaryEmotion.label)}
          </div>
          <div className="text-white">
            <p className="text-2xl font-bold">{primaryEmotion.label}</p>
            <p className="text-sm opacity-90">
              {Math.round(primaryEmotion.score * 100)}% confidence
            </p>
          </div>
        </div>
      )}

      {/* All Emotions Score Board */}
      {allEmotions.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
            All Emotions
          </p>
          {allEmotions.map((emotion) => (
            <div key={emotion.label} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-300">{emotion.label}</span>
                <span className="text-xs font-semibold text-gray-400">
                  {Math.round(emotion.score * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className={`bg-gradient-to-r ${getEmotionColor(emotion.label)} h-full transition-all`}
                  style={{ width: `${emotion.score * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmotionDisplay;
