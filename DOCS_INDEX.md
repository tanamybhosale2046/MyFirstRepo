# 📚 Documentation Index

Welcome to the AI Meme Guesser full-stack application! This index provides a quick navigation guide to all documentation.

## 🎯 For First-Time Users

**Start here!** These guides will help you get up and running quickly.

1. **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide ⭐ **START HERE**
   - Docker setup instructions
   - Manual installation steps
   - Testing the application
   - Troubleshooting

2. **[README.md](README.md)** - Project overview
   - Problem statement & roadmap
   - Tech stack overview
   - Feature list
   - Database schema

## 🏗️ Architecture & Design

Understand how the system works.

3. **[ARCHITECTURE.md](ARCHITECTURE.md)** - System design deep dive
   - System architecture diagram
   - Data flow diagrams
   - Component interactions
   - Database schema details
   - Scalability design

## 📡 API Documentation

Learn how to use the backend APIs.

4. **[API_REFERENCE.md](API_REFERENCE.md)** - Complete API documentation
   - All endpoint specifications
   - Request/response examples
   - Error handling
   - Testing with curl examples
   - Rate limiting details

## 🚀 Deployment & Operations

Get the application into production.

5. **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment guide
   - Docker deployment
   - Production configuration
   - Environment setup
   - Database backup/restore
   - Monitoring & health checks
   - Troubleshooting guide
   - Scaling recommendations

## 👨‍💻 Development

For contributors and developers.

6. **[CONTRIBUTING.md](CONTRIBUTING.md)** - Development workflow
   - Development setup
   - Code structure & conventions
   - Common development tasks
   - Testing guidelines
   - Git workflow
   - Performance tips
   - Hackathon-specific advice

## 📋 Project Structure

```
project1/
├── README.md                   # Main project documentation
├── QUICKSTART.md              # Quick start (5 minutes) ⭐
├── ARCHITECTURE.md            # System architecture
├── DEPLOYMENT.md              # Deployment guide
├── API_REFERENCE.md           # API documentation
├── CONTRIBUTING.md            # Contributing guide
├── LICENSE                    # MIT License
├── docker-compose.yml         # Docker configuration
│
├── frontend/                  # React + TypeScript UI
│   ├── src/
│   │   ├── components/        # React components (CameraCapture, etc)
│   │   ├── App.tsx            # Main application
│   │   └── index.tsx          # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── backend/                   # Express.js API server
│   ├── src/
│   │   ├── models/            # MongoDB schemas (Meme, Feedback)
│   │   ├── routes/            # API routes (memes, feedback, emotions)
│   │   ├── scripts/           # Utility scripts (database seeding)
│   │   └── server.ts          # Express server setup
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
│
└── ml-engine/                 # ML/AI services
    ├── src/
    │   ├── models/            # Emotion detection model
    │   ├── services/          # Recommendation algorithm
    │   └── server.ts          # ML API server
    ├── package.json
    ├── tsconfig.json
    └── Dockerfile
```

## 🚀 Quick Command Reference

### Start Everything (Docker)
```bash
npm run docker:up
```

### Start Individual Services
```bash
cd frontend && npm start        # http://localhost:3000
cd backend && npm run dev       # http://localhost:5000
cd ml-engine && npm run dev     # http://localhost:5001
```

### Database Operations
```bash
npm run docker:up
cd backend && npm run seed      # Populate with sample memes
```

### Stop Everything
```bash
npm run docker:down
```

## 📖 Feature Documentation

### Emotion Detection
- **Model**: TensorFlow.js + face-api.js (browser-based)
- **Supported**: Happy, Sad, Angry, Surprised, Disgusted, Fearful, Neutral
- **Accuracy**: ~85-90% on standard datasets
- **Privacy**: All processing happens in the user's browser

### Meme Recommendation System
- **Algorithm**: Weighted emotion matching
- **Weights**: 70% emotion match + 30% meme rating
- **Ranked**: By relevance score
- **Feedback**: User-provided improvement loop

### API Features
- **Rate Limiting**: 100 requests/15 minutes per IP
- **CORS**: Enabled for localhost:3000
- **Response Format**: Consistent JSON across all endpoints
- **Health Checks**: Monitoring endpoints for all services

## 🎯 Development Roadmap

### Level 1: Basic MVP ✅
- [x] Emotion detection from camera
- [x] Basic meme recommendation
- [x] Simple relevance scoring
- [x] User feedback collection

### Level 2: Advanced Features 🔄
- [ ] Compound emotion detection (excitement = happy + surprised)
- [ ] Better ranking algorithm
- [ ] Explanation generation
- [ ] Trending memes integration

### Level 3: Next Generation 🚀
- [ ] Dynamic meme generation with AI
- [ ] Caption generation (OpenAI/Replicate)
- [ ] Cultural adaptation
- [ ] Personalized recommendations via user history

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Frontend | React | 18.2 |
| Frontend Styling | Tailwind CSS | 3.3 |
| Emotion Detection | TensorFlow.js | 4.10 |
| Face Detection | face-api.js | 0.22 |
| Backend | Express.js | 4.18 |
| Backend Language | TypeScript | 5.2 |
| Database | MongoDB | 7.0 |
| ML Engine | Node.js | 18 |
| Containerization | Docker | Latest |

## 📞 Support & Troubleshooting

### Common Issues

| Problem | Solution |
|---------|----------|
| Port already in use | Kill process using the port |
| MongoDB won't connect | Check MONGODB_URI in .env |
| Camera not working | Grant permissions, check HTTPS |
| CORS errors | Verify CORS_ORIGIN in backend .env |
| Slow performance | Check Docker resources |

**Full troubleshooting guide**: See DEPLOYMENT.md → Troubleshooting

### Getting Help

1. Check relevant documentation above
2. Review logs: `docker-compose logs -f`
3. Test API endpoints: [API_REFERENCE.md](API_REFERENCE.md)
4. Check GitHub issues (if applicable)

## 🎓 Learning Resources

### Understanding the Code

**Frontend Architecture**
- React hooks and state management
- TypeScript interfaces and types
- Component composition
- API integration with Axios

**Backend Architecture**
- Express middleware and routing
- MongoDB document modeling
- RESTful API design
- Error handling

**ML/AI Logic**
- Emotion classification basics
- Weighted scoring algorithms
- TensorFlow.js concepts
- Model inference and optimization

### Tutorial Sequence

1. **Start**: [QUICKSTART.md - 5 min](QUICKSTART.md)
2. **Learn**: [ARCHITECTURE.md - 15 min](ARCHITECTURE.md)
3. **Explore**: [API_REFERENCE.md - 20 min](API_REFERENCE.md)
4. **Develop**: [CONTRIBUTING.md - ongoing](CONTRIBUTING.md)
5. **Deploy**: [DEPLOYMENT.md - when ready](DEPLOYMENT.md)

## 🏆 For Hackathon Teams

**Timeline Suggestion:**

**Day 1 (Planning)**
- Read README.md & QUICKSTART.md (15 min)
- Get application running (15 min)
- Understand architecture (30 min)
- Identify improvement areas (30 min)

**Day 2-3 (Development)**
- Enhance UI/UX following CONTRIBUTING.md
- Improve recommendation algorithms
- Add more meme data
- Test thoroughly
- Prepare demo

**Day 4 (Demo & Presentation)**
- Run final tests
- Prepare talking points
- Demo confidence with QUICKSTART.md commands
- Show code quality (CONTRIBUTING.md guidelines)

## 📝 Notes for Reviewers/Judges

- **Code Quality**: Follows TypeScript strict mode, clean architecture
- **Scalability**: Stateless backend, indexable database, containerized
- **Security**: No camera data transmission, CORS protection, rate limiting
- **Documentation**: Comprehensive guides for users and developers
- **Testing**: Ready for integration testing and performance benchmarking
- **Deployment**: Docker-ready with health checks and monitoring

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

---

## Next Steps

1. ✅ Read this file (you are here!)
2. → Open [QUICKSTART.md](QUICKSTART.md) to get running
3. → Explore [ARCHITECTURE.md](ARCHITECTURE.md) to understand the design
4. → Use [API_REFERENCE.md](API_REFERENCE.md) to test endpoints
5. → Follow [CONTRIBUTING.md](CONTRIBUTING.md) to start developing
6. → Check [DEPLOYMENT.md](DEPLOYMENT.md) when ready to deploy

**Let's build something awesome!** 🚀

---

**Last Updated**: February 2026  
**Project**: AI Meme Guesser  
**Status**: Level 1 MVP Ready
