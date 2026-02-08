# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React + TypeScript)        │
│  ┌─────────────────────────────────────────────────┐   │
│  │ • Camera Capture Component                      │   │
│  │ • Real-time Emotion Display                    │   │
│  │ • TensorFlow.js Integration                    │   │
│  │ • Meme Carousel & Feedback UI                  │   │
│  └─────────────────────────────────────────────────┘   │
└────────────────┬──────────────────────────────────────┘
                 │ HTTP/REST API
┌────────────────┴──────────────────────────────────────┐
│              API Gateway (Express)                     │
│  ┌──────────────────────────────────────────────────┐ │
│  │ CORS | Rate Limiting | Request Logging          │ │
│  └──────────────────────────────────────────────────┘ │
└─┬───────────────────────────────────────────────────┬─┘
  │                                                     │
  ├→ Meme Routes ──────────────────────────────────┐   │
  │  • GET /api/memes                              │   │
  │  • GET /api/memes/:id                          │   │
  │  • POST /api/recommendations                   │   │
  │                                                 │   │
  ├→ Emotion Routes ────────────────────────────────┤   │
  │  • GET /api/emotions/stats                     │   │
  │  • GET /api/emotions/summary                   │   │
  │                                                 │   │
  ├→ Feedback Routes ────────────────────────────────┤   │
  │  • POST /api/feedback                          │   │
  │  • GET /api/feedback/stats/:emotion            │   │
  │                                                 │   │
  └→ ML Engine Routes ────────────────────────────────┘   │
     • POST /api/emotions/analyze                      
     • POST /api/recommendations/score               

┌──────────────────────────────────────────────────────┐
│  Backend Services                                    │
│  ┌──────────────────────────────────────────────┐   │
│  │ Express.js Server (TypeScript)              │   │
│  │ • Route Handlers                            │   │
│  │ • API Logic                                 │   │
│  │ • Data Validation                           │   │
│  └──────────────────────────────────────────────┘   │
└──────────────┬───────────────────────────────────────┘
               │ MongoDB Driver
┌──────────────┴───────────────────────────────────────┐
│  Database (MongoDB)                                  │
│  ┌──────────────────────────────────────────────┐   │
│  │ Collections:                                │   │
│  │ • memes (indexed by emotion, rating)        │   │
│  │ • feedback (indexed by memeId, emotion)     │   │
│  └──────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│  ML Engine (Node.js + TensorFlow.js)                 │
│  ┌──────────────────────────────────────────────┐   │
│  │ • Emotion Detection Model                   │   │
│  │ • Recommendation Algorithm                  │   │
│  │ • Emotion Analysis                          │   │
│  └──────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────┘
```

## Data Flow

### Emotion Detection Flow
```
Camera Input
    ↓
Face Detection (TensorFlow.js - Browser)
    ↓
Emotion Classification (face-api.js - Browser)
    ↓
Emotion Scores [0.1, 0.2, 0.3, 0.2, 0.1, 0.05, 0.05]
    ↓
Send to Backend API
    ↓
ML Engine Analyzes & Normalizes
    ↓
Fetch Matching Memes from Database
    ↓
Rank by Relevance Score
    ↓
Return Top 10 Memes
    ↓
Display in UI with Feedback Options
```

## Component Interactions

### Frontend Components
- **CameraCapture**: Handles real-time video streaming and emotion detection
- **EmotionDisplay**: Shows primary emotion and confidence scores
- **MemeCarousel**: Displays recommended memes with feedback options
- **App**: Orchestrates component communication

### Backend Services
- **Meme Service**: Manages meme CRUD operations
- **Recommendation Service**: Scores and ranks memes
- **Feedback Service**: Records user feedback and generates insights

### ML Engine Services
- **Emotion Detector**: Normalizes and analyzes emotion scores
- **Recommendation Engine**: Weighted scoring algorithm

## Database Schema

### Meme Document
```javascript
{
  _id: ObjectId,
  title: String,
  url: String,
  category: [String],
  emotions: {
    happy: 0.9,
    sad: 0.1,
    angry: 0.2,
    surprised: 0.3,
    disgusted: 0.1,
    fearful: 0.05,
    neutral: 0.15
  },
  tags: [String],
  rating: 4.5,
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Document
```javascript
{
  _id: ObjectId,
  memeId: ObjectId,
  emotion: String,
  helpful: Boolean,
  feedback: String,
  userAgent: String,
  createdAt: Date
}
```

## Communication Protocol

**Frontend → Backend**: HTTP/REST with JSON payload
- Content-Type: application/json
- Authorization: Optional JWT token (future)
- CORS: Enabled for localhost:3000

**Backend → ML Engine**: HTTP/REST with JSON payload
- Internal service communication
- No authentication required

**Browser ↔ Camera**: WebRTC via getUserMedia API
- No data transmitted to server
- Processing done locally

## Security Considerations

1. **Privacy**: Camera data never leaves the browser
2. **CORS**: Prevented cross-origin attacks
3. **Rate Limiting**: 100 requests per 15 minutes per IP
4. **Input Validation**: All inputs validated before processing
5. **HTTPS**: Use in production

## Scalability Design

- **Horizontal Scaling**: Stateless backend can be replicated
- **Database Indexing**: Emotion and rating indexes for fast queries
- **Caching**: Potential for meme result caching
- **Load Balancing**: Ready for multiple backend instances
