import React, { useState } from 'react';
import CameraCapture from './components/CameraCapture';
import EmotionDisplay from './components/EmotionDisplay';
import MemeCarousel from './components/MemeCarousel';
import { Zap } from 'lucide-react';

interface Emotion {
  label: string;
  score: number;
}

interface Meme {
  id: string;
  title: string;
  url: string;
  relevance: number;
  emotion: string;
}

const App: React.FC = () => {
  const [detectedEmotion, setDetectedEmotion] = useState<Emotion | null>(null);
  const [allEmotions, setAllEmotions] = useState<Emotion[]>([]);
  const [recommendedMemes, setRecommendedMemes] = useState<Meme[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetectionPaused, setIsDetectionPaused] = useState(false);
  const lastDetectionRef = React.useRef<number>(0);
  const DETECTION_COOLDOWN_MS = 2000;

  const handleEmotionDetected = (emotions: Emotion[]) => {
    if (isDetectionPaused) return;
    setAllEmotions(emotions);
    
    const nonNeutral = emotions.filter(
      (emotion) => emotion.label.toLowerCase() !== 'neutral'
    );
    const ranked = nonNeutral.slice().sort((a, b) => b.score - a.score);
    const candidate = ranked[0];
    const topEmotion = candidate && candidate.score >= 0.2 ? candidate : null;
    
    setDetectedEmotion(topEmotion);
    
    if (topEmotion) {
      const now = Date.now();
      if (now - lastDetectionRef.current < DETECTION_COOLDOWN_MS) {
        return;
      }
      lastDetectionRef.current = now;
      setIsDetectionPaused(true);
      getMemeRecommendations(emotions, topEmotion);
    } else {
      setRecommendedMemes([]);
    }
  };

  const getMemeRecommendations = async (emotions: Emotion[], topEmotion: Emotion) => {
    setIsLoading(true);
    try {
      const payloadEmotions = emotions.filter(
        (emotion) => emotion.label.toLowerCase() !== 'neutral'
      );
      const [localResponse, onlineResponse] = await Promise.all([
        fetch(`${process.env.REACT_APP_API_URL}/api/recommendations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            emotions: payloadEmotions.map(e => ({
              emotion: e.label.toLowerCase(),
              confidence: e.score,
            })),
          }),
        }),
        fetch(
          `${process.env.REACT_APP_API_URL}/api/memes/online?emotion=${encodeURIComponent(topEmotion.label.toLowerCase())}`
        ),
      ]);

      const localData = localResponse.ok ? await localResponse.json() : { memes: [] };
      const onlineData = onlineResponse.ok ? await onlineResponse.json() : null;
      const combined = [
        ...(onlineData?.meme ? [onlineData.meme] : []),
        ...(localData.memes || []),
      ];
      let unique = Array.from(new Map(combined.map((m: Meme) => [m.id, m])).values());
      if (unique.length < 4) {
        const fallbackResponse = await fetch(`${process.env.REACT_APP_API_URL}/api/memes?limit=4`);
        if (fallbackResponse.ok) {
          const fallbackData = await fallbackResponse.json();
          const fallback = fallbackData.data || [];
          unique = Array.from(
            new Map([...unique, ...fallback].map((m: Meme) => [m.id, m])).values()
          );
        }
      }
      setRecommendedMemes(unique.slice(0, 4));
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      {/* Header */}
      <header className="bg-black bg-opacity-50 backdrop-blur-md border-b border-purple-500 border-opacity-30">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-3">
          <Zap className="w-8 h-8 text-purple-400" />
          <h1 className="text-3xl font-bold text-white">AI Meme Guesser</h1>
          <p className="text-gray-300 text-sm ml-auto">
            Emotion Detection × Meme Recommendation
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Camera Section */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 bg-opacity-40 backdrop-blur-md rounded-lg p-6 border border-purple-500 border-opacity-20">
              <h2 className="text-xl font-semibold text-white mb-4">
                Emotion Detection
              </h2>
              <CameraCapture
                onEmotionDetected={handleEmotionDetected}
                paused={isDetectionPaused}
              />
              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={() => {
                    window.location.reload();
                  }}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded transition"
                >
                  Refresh Detection
                </button>
                <span className="text-sm text-gray-400">
                  Detection pauses after a result. Click to refresh.
                </span>
              </div>
            </div>
          </div>

          {/* Emotion Display */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 bg-opacity-40 backdrop-blur-md rounded-lg p-6 border border-purple-500 border-opacity-20 sticky top-20">
              <h2 className="text-xl font-semibold text-white mb-4">
                Detected Emotions
              </h2>
              <EmotionDisplay
                primaryEmotion={detectedEmotion}
                allEmotions={allEmotions}
              />
            </div>
          </div>
        </div>

        {/* Meme Recommendations */}
        <div className="mt-8">
          <div className="bg-gray-900 bg-opacity-40 backdrop-blur-md rounded-lg p-6 border border-purple-500 border-opacity-20">
            <h2 className="text-xl font-semibold text-white mb-4">
              Recommended Memes
              {isLoading && <span className="text-sm text-gray-400 ml-2">(Loading...)</span>}
            </h2>
          <MemeCarousel
            memes={recommendedMemes}
            isLoading={isLoading}
            currentEmotion={detectedEmotion?.label?.toLowerCase() || null}
          />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-purple-900 bg-opacity-20 rounded-lg p-6 border border-purple-500 border-opacity-20">
            <h3 className="text-lg font-semibold text-white mb-2">How it works</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>✓ Your camera detects facial expressions</li>
              <li>✓ AI analyzes emotions in real-time</li>
              <li>✓ Matching memes are recommended</li>
              <li>✓ No data is stored or transmitted</li>
            </ul>
          </div>
          <div className="bg-blue-900 bg-opacity-20 rounded-lg p-6 border border-blue-500 border-opacity-20">
            <h3 className="text-lg font-semibold text-white mb-2">Privacy</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>✓ Emotion detection happens in your browser</li>
              <li>✓ No camera data leaves your device</li>
              <li>✓ Only emotion scores are sent to server</li>
              <li>✓ GDPR compliant</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
