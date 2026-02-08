#!/bin/bash
# Complete setup script for AI Meme Guesser

echo "🚀 AI Meme Guesser - Setup Script"
echo "=================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${BLUE}1. Checking Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+."
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v) found${NC}"

# Check Docker (optional)
if command -v docker &> /dev/null; then
    echo -e "${GREEN}✓ Docker $(docker -v) found${NC}"
    USE_DOCKER=true
else
    echo "⚠️  Docker not found. Manual setup will be required."
    USE_DOCKER=false
fi

# Install dependencies
echo -e "${BLUE}2. Installing dependencies...${NC}"
npm install

echo -e "${BLUE}3. Setting up environment files...${NC}"
# Create .env files if they don't exist
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✓ Created backend/.env"
fi

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo "✓ Created frontend/.env"
fi

if [ ! -f ml-engine/.env ]; then
    cp ml-engine/.env.example ml-engine/.env
    echo "✓ Created ml-engine/.env"
fi

if [ "$USE_DOCKER" = true ]; then
    echo -e "${BLUE}4. Starting Docker services...${NC}"
    npm run docker:up
    
    echo -e "${BLUE}5. Waiting for services to initialize...${NC}"
    sleep 10
    
    echo -e "${BLUE}6. Seeding database...${NC}"
    docker-compose exec -T backend npm run seed
    
    echo -e "${GREEN}✓ Setup complete!${NC}"
    echo ""
    echo "Services running:"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:5000"
    echo "  ML Engine: http://localhost:5001"
else
    echo -e "${BLUE}4. Installing service dependencies...${NC}"
    
    cd frontend
    npm install
    cd ..
    
    cd backend
    npm install
    cd ..
    
    cd ml-engine
    npm install
    cd ..
    
    echo -e "${GREEN}✓ Setup complete!${NC}"
    echo ""
    echo "To start services, open 3 terminals and run:"
    echo "  Terminal 1: cd frontend && npm start"
    echo "  Terminal 2: cd backend && npm run dev"
    echo "  Terminal 3: cd ml-engine && npm run dev"
    echo ""
    echo "Don't forget to:"
    echo "  1. Start MongoDB separately"
    echo "  2. Run 'cd backend && npm run seed' to populate database"
fi

echo ""
echo "📚 Documentation: https://github.com/yourusername/ai-meme-guesser"
echo "🚀 Start building!"
