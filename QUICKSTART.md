# 🚀 Quick Start Guide

## 5-Minute Setup

### Prerequisites Check
- [ ] Node.js 16+ installed
- [ ] Docker & Docker Compose installed (optional for local dev)
- [ ] Git installed
- [ ] 2GB free RAM minimum

### Option 1: Using Docker (Recommended for Hackathon)

```bash
# 1. Navigate to project
cd project1

# 2. Start everything with one command
npm run docker:up

# 3. Wait for services to initialize (30 seconds)
# Monitor with: docker-compose logs -f

# 4. Open browser
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000/api/health
# ML Engine: http://localhost:5001/api/health

# 5. Stop when done
npm run docker:down
```

**Time: ~2 minutes ⏱️**

### Option 2: Manual Setup (For Development)

#### Terminal 1: Frontend
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

#### Terminal 2: Backend
```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

#### Terminal 3: ML Engine
```bash
cd ml-engine
npm install
npm run dev
# Runs on http://localhost:5001
```

#### Terminal 4: MongoDB (if not using Docker)
```bash
# Using Docker
docker run -d -p 27017:27017 mongo:latest

# Or use MongoDB Atlas (cloud)
# Update backend/.env with connection string
```

#### Seed Database
```bash
cd backend
npm run seed
# Loads sample memes
```

**Time: ~3-5 minutes ⏱️**

## Testing the Application

### 1. Test Emotion Detection
Open http://localhost:3000 in your browser:
- Allow camera access
- Make different facial expressions
- Watch real-time emotion detection

### 2. Test Recommendations
- Detected emotions will automatically fetch matching memes
- See memes ranked by relevance
- Give feedback on recommendations

### 3. Test APIs with curl
```bash
# Get all memes
curl http://localhost:5000/api/memes

# Get emotion stats
curl http://localhost:5000/api/emotions/stats

# Test emotion analysis
curl -X POST http://localhost:5001/api/emotions/analyze \
  -H "Content-Type: application/json" \
  -d '{"emotionScores": [0.8, 0.1, 0.05, 0.02, 0.01, 0.01, 0.01]}'

# Get recommendation score
curl -X POST http://localhost:5001/api/recommendations/score \
  -H "Content-Type: application/json" \
  -d '{
    "emotionScores": [0.8, 0.1, 0.05, 0.02, 0.01, 0.01, 0.01],
    "memes": [{"id": "1", "emotions": {"happy": 0.9}, "rating": 4.5}]
  }'
```

## Project Structure

```
project1/
├── frontend/              # React UI
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.tsx        # Main app
│   │   └── index.tsx      # Entry point
│   └── package.json
├── backend/               # Express API
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── models/        # MongoDB schemas
│   │   └── server.ts      # Express server
│   └── package.json
├── ml-engine/             # Emotion detection
│   ├── src/
│   │   ├── models/        # ML models
│   │   ├── services/      # Algorithms
│   │   └── server.ts      # ML API server
│   └── package.json
├── docker-compose.yml     # Docker configuration
├── README.md              # Full documentation
├── ARCHITECTURE.md        # System design
├── DEPLOYMENT.md          # Deployment guide
└── LICENSE
```

## Common Tasks

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ml-engine
```

### Access Database
```bash
# Using MongoDB Compass GUI
# Connect to: mongodb://localhost:27017

# Using MongoDB CLI
mongosh "mongodb://localhost:27017/meme-guesser"

# View memes
db.memes.find()

# View feedback
db.feedbacks.find()
```

### Develop a Single Service
```bash
# Start Docker services except one
docker-compose up backend mongodb ml-engine
# Run frontend locally
cd frontend && npm run dev
```

### Reset Everything
```bash
# Stop all containers
npm run docker:down

# Remove all volumes (clean slate)
docker-compose down -v

# Restart fresh
npm run docker:up
```

## Useful Commands

```bash
# Install deps for all services
npm install

# Build all services
npm run build

# Run tests
npm run test

# Check API health
curl http://localhost:5000/api/health
curl http://localhost:5001/api/health

# Seed database again
docker-compose exec backend npm run seed

# View service stats
docker-compose stats

# SSH into container
docker-compose exec backend sh
docker-compose exec backend npm run seed
```

## Hackathon Tips

### For Demo
1. Pre-load the application
2. Have well-lit camera setup
3. Have 2-3 different emotional expressions ready
4. Show console logs for debugging
5. Demo the API endpoints with Postman/curl

### For Development
1. Use separate terminals for each service
2. watch terminal logs for errors
3. Use browser DevTools for frontend debugging
4. Use MongoDB Compass to inspect database
5. Test APIs with Postman collection (create one)

### Live Development
```bash
# With docker-compose in detached mode
npm run docker:up -d

# Make code changes
# Changes automatically reload in frontend
# Backend needs restart: docker-compose restart backend

# View changes
docker-compose logs -f
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Kill process: `lsof -i :3000` → `kill -9 <PID>` |
| MongoDB won't connect | Check `mongodb://localhost:27017` in .env |
| Camera not working | Grant permissions, check HTTPS req in prod |
| CORS errors | Verify `CORS_ORIGIN` in backend .env |
| Slow performance | Check Docker resources, increase memory/CPU |

## Next Steps

1. ✅ Get it running (5 min)
2. 🎨 Customize UI (10 min) - Edit `frontend/src/App.tsx`
3. 📊 Add more memes (5 min) - Edit `backend/src/scripts/seedDatabase.ts`
4. 🧠 Tweak algorithms (15 min) - Edit `ml-engine/src/services/recommendations.ts`
5. 🚀 Deploy (20 min) - Follow DEPLOYMENT.md

## Need Help?

- Check logs: `docker-compose logs -f`
- Check API: `curl http://localhost:5000/api/health`
- Check database: Use MongoDB Compass GUI
- Check frontend: Browser DevTools (F12)

---

**Ready to build? Let's go! 🚀**
