import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as faceapi from '@vladmandic/face-api';
import * as tf from '@tensorflow/tfjs';
import { AlertCircle, Loader } from 'lucide-react';

interface CameraCaptureProps {
  onEmotionDetected: (emotions: Array<{ label: string; score: number }>) => void;
  paused: boolean;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onEmotionDetected, paused }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onEmotionDetectedRef = useRef(onEmotionDetected);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const isDetectingRef = useRef(false);
  const modelsReadyRef = useRef(false);
  const smoothingRef = useRef<Array<Record<string, number>>>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [needsUserGesture, setNeedsUserGesture] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const SMOOTH_WINDOW = 5;

  const stopCamera = useCallback(() => {
    isDetectingRef.current = false;
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
    setNeedsUserGesture(false);
  }, []);

  const stopDetectionLoop = useCallback(() => {
    isDetectingRef.current = false;
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  useEffect(() => {
    onEmotionDetectedRef.current = onEmotionDetected;
  }, [onEmotionDetected]);

  const startDetection = useCallback(() => {
    if (paused) return;
    isDetectingRef.current = true;
    const detectEmotions = async () => {
      const video = videoRef.current;
      if (!video || !isDetectingRef.current || paused) return;
      if (video.readyState < 2) {
        animationFrameRef.current = requestAnimationFrame(detectEmotions);
        return;
      }

      try {
        const detections = await faceapi
          .detectAllFaces(
            video,
            new faceapi.TinyFaceDetectorOptions({
              inputSize: 224,
              scoreThreshold: 0.2,
            })
          )
          .withFaceExpressions();

        if (detections.length > 0) {
          const expressions = detections[0].expressions;
          const current = Object.fromEntries(
            Object.entries(expressions).map(([emotion, score]) => [
              emotion,
              Number(score),
            ])
          );

          smoothingRef.current.push(current);
          if (smoothingRef.current.length > SMOOTH_WINDOW) {
            smoothingRef.current.shift();
          }

          const totals: Record<string, number> = {};
          smoothingRef.current.forEach((snapshot) => {
            Object.entries(snapshot).forEach(([emotion, score]) => {
              totals[emotion] = (totals[emotion] || 0) + score;
            });
          });

          const averaged = Object.fromEntries(
            Object.entries(totals).map(([emotion, total]) => [
              emotion,
              total / smoothingRef.current.length,
            ])
          );

          const emotionArray = Object.entries(averaged)
            .map(([emotion, score]) => ({
              label: emotion.charAt(0).toUpperCase() + emotion.slice(1),
              score: Math.round(score * 100) / 100,
            }))
            .sort((a, b) => b.score - a.score);

          onEmotionDetectedRef.current(emotionArray);

          // Draw on canvas
          if (canvasRef.current) {
            const displaySize = {
              width: video.width,
              height: video.height,
            };
            faceapi.matchDimensions(canvasRef.current, displaySize);
            const resizedDetections = faceapi.resizeResults(
              detections,
              displaySize
            );
            faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
            faceapi.draw.drawFaceExpressions(
              canvasRef.current,
              resizedDetections
            );
          }
        }
      } catch (err) {
        console.error('Emotion detection error:', err);
      }

      animationFrameRef.current = requestAnimationFrame(detectEmotions);
    };

    detectEmotions();
  }, [paused]);

  const ensureModelsLoaded = useCallback(async () => {
    if (modelsReadyRef.current) return;
    console.log('Loading face-api models...');
    try {
      await tf.setBackend('webgl');
    } catch {
      await tf.setBackend('cpu');
    }
    await tf.ready();
    const loadModels = async (baseUrl: string) => {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl),
        faceapi.nets.faceExpressionNet.loadFromUri(baseUrl),
        faceapi.nets.faceLandmark68Net.loadFromUri(baseUrl),
      ]);
    };

    const localModelUrl = `${process.env.PUBLIC_URL || ''}/models`;
    try {
      await loadModels(localModelUrl);
    } catch (localErr) {
      console.warn('Local model load failed, falling back to CDN.', localErr);
      const cdnUrl = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@latest/model/';
      await loadModels(cdnUrl);
    }
    modelsReadyRef.current = true;
    console.log('Models loaded successfully');
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      await ensureModelsLoaded();

      // Request camera with retry logic
      console.log('Requesting camera access...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        const video = videoRef.current;
        video.srcObject = stream;
        video.muted = true;
        video.playsInline = true;
        video.setAttribute('playsinline', 'true');
        video.setAttribute('muted', 'true');
        video.onloadedmetadata = async () => {
          try {
            const track = stream.getVideoTracks()[0];
            const settings = track?.getSettings?.();
            if (settings?.width && settings?.height) {
              video.width = settings.width;
              video.height = settings.height;
            }
            await video.play();
            setNeedsUserGesture(false);
            setIsCameraOn(true);
            startDetection();
          } catch (err) {
            console.error('Video play error:', err);
            setNeedsUserGesture(true);
            const errMsg = err instanceof Error ? err.message : String(err);
            setError(`Failed to play video stream: ${errMsg}`);
          }
        };
      }
      setIsLoading(false);
      console.log('Camera initialized successfully');
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      console.error('Camera initialization error:', err);

      // Provide user-friendly error messages
      if (errorMsg.includes('NotAllowedError') || errorMsg.includes('Permission denied')) {
        setError('Camera permission denied. Please allow camera access in your browser settings and reload the page.');
      } else if (errorMsg.includes('NotFoundError') || errorMsg.includes('no device')) {
        setError('No camera device found. Please connect a camera.');
      } else if (errorMsg.includes('NotReadableError')) {
        setError('Camera is in use by another application.');
      } else {
        setError(`Failed to access camera: ${errorMsg}`);
      }
      setIsLoading(false);
    }
  }, [ensureModelsLoaded, startDetection]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  useEffect(() => {
    if (paused) {
      stopDetectionLoop();
      return;
    }
    if (isCameraOn) {
      startDetection();
    }
  }, [paused, isCameraOn, startDetection, stopDetectionLoop]);

  return (
    <div className="relative">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900 bg-opacity-90 flex items-center justify-center rounded-lg z-10">
          <div className="flex flex-col items-center gap-3">
            <Loader className="w-8 h-8 text-purple-400 animate-spin" />
            <p className="text-white">Loading emotion detection models...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 bg-red-900 bg-opacity-90 flex items-center justify-center rounded-lg z-10">
          <div className="flex flex-col items-center gap-4 px-4 text-center">
            <AlertCircle className="w-12 h-12 text-red-300" />
            <p className="text-white font-semibold text-lg">{error}</p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setError(null);
                  setIsLoading(true);
                  window.location.reload();
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
              >
                Retry
              </button>
              <button
                onClick={() => {
                  // Open browser settings guide
                  alert('To enable camera:\n1. Click the lock/camera icon in address bar\n2. Set Camera to "Allow"\n3. Reload the page');
                }}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
              >
                Instructions
              </button>
            </div>
          </div>
        </div>
      )}

      {needsUserGesture && !error && (
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded-lg z-10">
          <button
            onClick={async () => {
              if (videoRef.current) {
                try {
                  await videoRef.current.play();
                  setNeedsUserGesture(false);
                  if (!isCameraOn) {
                    setIsCameraOn(true);
                    startDetection();
                  }
                } catch (err) {
                  const errMsg = err instanceof Error ? err.message : String(err);
                  setError(`Failed to play video stream: ${errMsg}`);
                }
              }
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
          >
            Tap to start camera
          </button>
        </div>
      )}

      <div className="relative bg-black rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-auto"
          style={{ maxHeight: '480px' }}
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
        />
        <div className="absolute bottom-3 right-3 flex gap-2">
          {isCameraOn ? (
            <button
              onClick={stopCamera}
              className="px-3 py-1.5 text-sm bg-red-600 hover:bg-red-700 text-white rounded shadow"
            >
              Stop Camera
            </button>
          ) : (
            <button
              onClick={startCamera}
              className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-700 text-white rounded shadow"
            >
              Start Camera
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CameraCapture;
