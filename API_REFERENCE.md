# 📡 API Reference

## Base URLs

- **Backend**: `http://localhost:5000`
- **ML Engine**: `http://localhost:5001`

## Response Format

All responses are JSON:
```json
{
  "success": true,
  "data": {},
  "error": "null or error message"
}
```

---

## Backend API Endpoints

### Health Check

#### Get Server Health
```http
GET /api/health
```
**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-02-06T10:00:00.000Z",
  "uptime": 3600.5
}
```

---

## Meme Endpoints

### Get Meme Recommendations

```http
POST /api/recommendations
Content-Type: application/json

{
  "emotions": [
    {
      "emotion": "happy",
      "confidence": 0.9
    },
    {
      "emotion": "surprised",
      "confidence": 0.3
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "memes": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "When you finally understand the assignment",
      "url": "https://...",
      "emotion": "happy",
      "relevance": 0.85,
      "rating": 4.5
    }
  ],
  "timestamp": "2026-02-06T10:00:00.000Z"
}
```

**Status Codes:**
- `200`: Success
- `400`: Invalid emotion data
- `500`: Server error

---

### Get All Memes

```http
GET /api/memes?category=success&emotion=happy&limit=20&skip=0
```

**Query Parameters:**
- `category` (optional): Filter by category
- `emotion` (optional): Filter by emotion
- `limit` (optional): Results per page (default: 10)
- `skip` (optional): Number of results to skip (default: 0)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Meme Title",
      "url": "https://...",
      "category": ["success"],
      "emotions": {
        "happy": 0.9,
        "sad": 0.1
      },
      "rating": 4.5,
      "tags": ["achievement"],
      "createdAt": "2026-02-06T10:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 100,
    "limit": 20,
    "skip": 0
  }
}
```

---

### Get Meme by ID

```http
GET /api/memes/{memeId}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Meme Title",
    "url": "https://...",
    "rating": 4.5
  }
}
```

---

### Create Meme (Admin)

```http
POST /api/memes
Content-Type: application/json

{
  "title": "New Meme Title",
  "url": "https://...",
  "category": ["funny"],
  "emotions": {
    "happy": 0.9,
    "sad": 0.1,
    "angry": 0.05,
    "surprised": 0.2,
    "disgusted": 0.1,
    "fearful": 0.05,
    "neutral": 0.15
  },
  "tags": ["funny", "relatable"],
  "rating": 4.2
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "New Meme Title",
    "url": "https://..."
  }
}
```

---

## Feedback Endpoints

### Submit Feedback

```http
POST /api/feedback
Content-Type: application/json

{
  "memeId": "507f1f77bcf86cd799439011",
  "emotion": "happy",
  "helpful": true,
  "feedback": "Great meme for this emotion!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback recorded successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "memeId": "507f1f77bcf86cd799439011",
    "emotion": "happy",
    "helpful": true,
    "createdAt": "2026-02-06T10:00:00.000Z"
  }
}
```

---

### Get Feedback Statistics

```http
GET /api/feedback/stats/{emotion}
```

**Parameters:**
- `emotion` (required): One of `happy`, `sad`, `angry`, `surprised`, `disgusted`, `fearful`, `neutral`

**Response:**
```json
{
  "success": true,
  "emotion": "happy",
  "stats": {
    "helpful": 45,
    "unhelpful": 5,
    "total": 50,
    "helpfulPercentage": 90.0
  }
}
```

---

## Emotion Endpoints

### Get Emotion Statistics

```http
GET /api/emotions/stats
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "happy",
      "count": 150,
      "helpful": 135
    },
    {
      "_id": "sad",
      "count": 80,
      "helpful": 70
    }
  ],
  "timestamp": "2026-02-06T10:00:00.000Z"
}
```

---

### Get Emotion Summary

```http
GET /api/emotions/summary
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "emotion": "happy",
      "total": 150,
      "helpful": 135,
      "rate": 90.0
    },
    {
      "emotion": "sad",
      "total": 80,
      "helpful": 70,
      "rate": 87.5
    }
  ]
}
```

---

## ML Engine API Endpoints

### Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "ML Engine",
  "timestamp": "2026-02-06T10:00:00.000Z",
  "models": {
    "emotionDetection": true,
    "tensorFlow": true
  }
}
```

---

### Analyze Emotions

```http
POST /api/emotions/analyze
Content-Type: application/json

{
  "emotionScores": [
    0.8,    // happy
    0.1,    // sad
    0.05,   // angry
    0.02,   // surprised
    0.01,   // disgusted
    0.01,   // fearful
    0.01    // neutral
  ]
}
```

**Response:**
```json
{
  "success": true,
  "primaryEmotion": "happy",
  "analysis": [
    {
      "emotion": "happy",
      "confidence": 0.7826,
      "percentile": 78
    },
    {
      "emotion": "sad",
      "confidence": 0.0978,
      "percentile": 10
    }
  ],
  "timestamp": "2026-02-06T10:00:00.000Z"
}
```

---

### Score Recommendations

```http
POST /api/recommendations/score
Content-Type: application/json

{
  "emotionScores": [
    0.8, 0.1, 0.05, 0.02, 0.01, 0.01, 0.01
  ],
  "memes": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Happy Meme",
      "url": "https://...",
      "emotions": {
        "happy": 0.9,
        "sad": 0.1
      },
      "rating": 4.5
    },
    {
      "id": "507f1f77bcf86cd799439012",
      "title": "Sad Meme",
      "url": "https://...",
      "emotions": {
        "happy": 0.2,
        "sad": 0.8
      },
      "rating": 4.2
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "memes": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Happy Meme",
      "recommendationScore": 0.85,
      "scoreBreakdown": {
        "emotionMatch": 0.87,
        "ratingBoost": 0.90
      }
    },
    {
      "id": "507f1f77bcf86cd799439012",
      "title": "Sad Meme",
      "recommendationScore": 0.15,
      "scoreBreakdown": {
        "emotionMatch": 0.08,
        "ratingBoost": 0.84
      }
    }
  ],
  "timestamp": "2026-02-06T10:00:00.000Z"
}
```

---

### Get Model Info

```http
GET /api/models/info
```

**Response:**
```json
{
  "success": true,
  "models": {
    "emotionDetection": {
      "name": "Face Expression Recognition",
      "version": "1.0",
      "emotions": [
        "happy",
        "sad",
        "angry",
        "surprised",
        "disgusted",
        "fearful",
        "neutral"
      ],
      "accuracy": "85-90%"
    },
    "recommendation": {
      "name": "Emotion-based Meme Recommendation",
      "version": "1.0",
      "algorithm": "Weighted Emotion Matching",
      "weights": {
        "emotionMatch": 0.7,
        "rating": 0.3
      }
    }
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid emotion data. Expected array of emotion objects."
}
```

### 404 Not Found
```json
{
  "error": "Meme not found"
}
```

### 500 Internal Server Error
```json
{
  "error": {
    "message": "Failed to fetch recommendations",
    "status": 500
  }
}
```

---

## Testing with curl

### Get Health Status
```bash
curl http://localhost:5000/api/health
curl http://localhost:5001/api/health
```

### Get All Memes
```bash
curl http://localhost:5000/api/memes?limit=5
```

### Submit Feedback
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "memeId": "507f1f77bcf86cd799439011",
    "emotion": "happy",
    "helpful": true
  }'
```

### Get Recommendations
```bash
curl -X POST http://localhost:5000/api/recommendations \
  -H "Content-Type: application/json" \
  -d '{
    "emotions": [
      {"emotion": "happy", "confidence": 0.8},
      {"emotion": "surprised", "confidence": 0.3}
    ]
  }'
```

### Analyze Emotions
```bash
curl -X POST http://localhost:5001/api/emotions/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "emotionScores": [0.8, 0.1, 0.05, 0.02, 0.01, 0.01, 0.01]
  }'
```

---

## Rate Limiting

- Limit: 100 requests per 15 minutes per IP
- Headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## CORS Settings

- Allowed Origins: `http://localhost:3000` (development)
- Allowed Methods: `GET`, `POST`, `PUT`, `DELETE`
- Allowed Headers: `Content-Type`, `Authorization`

## Emotion Values

All emotion endpoints use 7 emotions:

| Emotion | Code | Description |
|---------|------|-------------|
| Happy | `happy` | Positive, joyful, content |
| Sad | `sad` | Unhappy, sorrowful, down |
| Angry | `angry` | Irritated, frustrated, furious |
| Surprised | `surprised` | Shocked, astonished, amazed |
| Disgusted | `disgusted` | Repulsed, offended, sickened |
| Fearful | `fearful` | Afraid, scared, anxious |
| Neutral | `neutral` | No strong emotion, calm |

---

**Last Updated:** February 2026
