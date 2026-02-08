# 🚀 Deployment Guide

## Prerequisites

- Docker & Docker Compose installed
- Node.js 16+ (for local development)
- MongoDB (Docker or local instance)
- Git for version control

## Local Development Setup

### 1. Clone & Navigate
```bash
cd project1
```

### 2. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd ../backend
npm install
```

#### ML Engine
```bash
cd ../ml-engine
npm install
cd ..
```

### 3. Environment Setup

Create `.env` files in each service:

**backend/.env**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/meme-guesser
JWT_SECRET=your-secret-key-here
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**frontend/.env**
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ML_API_URL=http://localhost:5001
```

**ml-engine/.env**
```
PORT=5001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 4. Start MongoDB Locally
```bash
# Using Docker
docker run -d -p 27017:27017 --name meme-mongo mongo:latest

# Or use MongoDB Compass/Atlas for cloud database
```

### 5. Seed Database
```bash
cd backend
npm run seed
cd ..
```

### 6. Run All Services
```bash
# Terminal 1: Frontend
cd frontend
npm start

# Terminal 2: Backend
cd backend
npm run dev

# Terminal 3: ML Engine
cd ml-engine
npm run dev
```

The application will be available at: http://localhost:3000

## Docker Deployment

### Build & Run with Docker Compose

```bash
# Build all services
npm run docker:build

# Start all services
npm run docker:up

# Stop all services
npm run docker:down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ml-engine
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- ML Engine: http://localhost:5001
- MongoDB: localhost:27017

## Production Deployment

### Using Docker (Recommended)

1. **Build production images**
   ```bash
   docker-compose -f docker-compose.yml build
   ```

2. **Configure environment**
   ```bash
   # Create production .env file
   cp .env.production.example .env.production
   # Edit with production values
   ```

3. **Deploy to cloud**
   - Push Docker images to registry (Docker Hub, ECR, etc.)
   - Deploy using Kubernetes, AWS ECS, or similar

### Environment Variables for Production

**Backend**
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/meme-guesser
JWT_SECRET=<strong-random-secret-from-env>
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
```

**Frontend**
```
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ML_API_URL=https://ml.yourdomain.com
```

### SSL/HTTPS Setup

Use Nginx reverse proxy with Let's Encrypt:

```nginx
upstream backend {
  server backend:5000;
}

upstream ml_engine {
  server ml-engine:5001;
}

server {
  listen 443 ssl http2;
  server_name api.yourdomain.com;

  ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/privkey.pem;

  location / {
    proxy_pass http://backend;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## Monitoring & Health Checks

### Health Check Endpoints

```bash
# Backend health
curl http://localhost:5000/api/health

# ML Engine health
curl http://localhost:5001/api/health
```

### LoggyLogging Setup

View application logs:
```bash
# Docker logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

## Database Backup

### MongoDB Backup

```bash
# Backup database
mongodump --uri "mongodb://localhost:27017/meme-guesser" --out ./backup

# Restore database
mongorestore --uri "mongodb://localhost:27017/meme-guesser" ./backup
```

## Performance Optimization

1. **Frontend**
   - Enable gzip compression
   - Minimize and bundle assets
   - Use CDN for static files
   - Lazy load components

2. **Backend**
   - Add database indexes (emotion, rating)
   - Implement caching layer (Redis)
   - Use connection pooling
   - Rate limiting enabled

3. **ML Engine**
   - Pre-load models on startup
   - Implement request queuing for heavy computations

## Troubleshooting

### Port already in use
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB connection failed
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access if using Atlas

### CORS errors
- Check CORS_ORIGIN in backend .env
- Ensure frontend URL matches configuration

### Out of memory
- Increase Docker memory limits
- Check for memory leaks in logs
- Optimize database queries

## Rollback Procedure

```bash
# Stop current deployment
npm run docker:down

# Revert to previous image tag
docker-compose -f docker-compose.yml pull

# Restart services
npm run docker:up
```

## Scaling Guide

For high-traffic scenarios:

1. **Horizontal Scaling**: Run multiple backend instances behind load balancer
2. **Database Replication**: Set up MongoDB replica set
3. **Caching Layer**: Add Redis for frequently accessed memes
4. **CDN**: Distribute meme images globally
5. **Microservices**: Separate ML and recommendation services if needed
