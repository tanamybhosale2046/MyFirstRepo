# AI Meme Guesser - Project Development Guide

## Project Overview
Full-stack AI Meme Guesser application with emotion detection from camera input, meme recommendation engine, and ML-powered insights.

## Architecture

### Frontend
- React 18 + TypeScript
- TensorFlow.js for client-side emotion detection
- Tailwind CSS for styling
- WebRTC for camera access

### Backend
- Express.js with TypeScript
- MongoDB for data storage
- JWT authentication
- RESTful API

### ML Engine
- Emotion detection model (CNN)
- Face detection and recognition
- Recommendation algorithm

## Development Steps

- [ ] **Frontend Setup**
  - Initialize React + TypeScript
  - Install dependencies (React, TensorFlow.js, Axios, Tailwind)
  - Create UI components
  - Implement camera access
  - Add emotion detection integration

- [ ] **Backend Setup**
  - Initialize Express.js with TypeScript
  - Configure MongoDB connection
  - Create API routes
  - Implement authentication
  - Add meme database seeding

- [ ] **ML Engine Setup**
  - Initialize Node.js project
  - Add TensorFlow.js and Face-api models
  - Create emotion detection service
  - Build recommendation algorithm

- [ ] **Integration**
  - Connect frontend to backend APIs
  - Connect frontend to ML engine
  - Test end-to-end workflow
  - Add error handling

- [ ] **Documentation**
  - API documentation
  - Deployment guide
  - Development guide
  - User guide

## Key Files to Create

### Frontend
- src/components/CameraCapture.tsx
- src/components/EmotionDisplay.tsx
- src/components/MemeCarousel.tsx
- src/services/emotionDetection.ts
- src/services/api.ts

### Backend
- src/routes/memes.ts
- src/routes/emotions.ts
- src/models/Meme.ts
- src/models/Feedback.ts
- src/services/memeService.ts

### ML Engine
- src/models/emotionDetector.ts
- src/services/faceDetection.ts
- src/services/recommendations.ts

## Running the Project

```bash
# Install all dependencies
npm install

# Start development (all services)
npm run dev

# Or start individual services
npm run dev:frontend
npm run dev:backend
npm run dev:ml
```

## Docker Deployment

```bash
# Build and start containers
npm run docker:up

# Stop containers
npm run docker:down
```

## Database Seeding

Run seed script to populate meme database with sample data:

```bash
cd backend
npm run seed
```

## Testing

```bash
npm test
```

## Environment Variables

See individual service .env files for configuration.

## Progress Tracking

- Level 1: Basic emotion detection and meme recommendations
- Level 2: Advanced emotion handling and ranking
- Level 3: Dynamic meme generation (future)
