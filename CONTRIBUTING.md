# 🤝 Contributing Guide

## Development Workflow

### 1. Set Up Your Development Environment

```bash
# Clone and navigate
cd project1

# Install dependencies for all services
npm install

# Start development servers
npm run dev
# Or individually:
# Terminal 1: cd frontend && npm start
# Terminal 2: cd backend && npm run dev
# Terminal 3: cd ml-engine && npm run dev
```

### 2. Code Structure

Each service follows similar patterns:

**Frontend (React)**
```
frontend/src/
├── components/         # Reusable React components
│   ├── CameraCapture.tsx
│   ├── EmotionDisplay.tsx
│   └── MemeCarousel.tsx
├── services/          # API & third-party calls
├── hooks/             # Custom React hooks
├── types/             # TypeScript interfaces
├── utils/             # Helper functions
├── App.tsx            # Root component
└── index.tsx          # Entry point
```

**Backend (Express)**
```
backend/src/
├── models/            # MongoDB schemas
├── routes/            # API endpoints
├── services/          # Business logic
├── middleware/        # Custom middleware
├── scripts/           # Utility scripts (seeding, etc)
└── server.ts          # Express app
```

**ML Engine (Node.js)**
```
ml-engine/src/
├── models/            # ML models & algorithms
├── services/          # Recommendation logic
└── server.ts          # Express API
```

### 3. Making Changes

#### Feature Development
```bash
# 1. Create feature branch
git checkout -b feature/emotion-enhancement

# 2. Make changes
# Edit files in your chosen service

# 3. Test locally
npm run test

# 4. Commit
git add .
git commit -m "feat: add emotion enhancement"

# 5. Push
git push origin feature/emotion-enhancement
```

#### File Naming Conventions
- Components: PascalCase (e.g., `CameraCapture.tsx`)
- Functions: camelCase (e.g., `calculateScore.ts`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_URLs.ts`)

### 4. Testing

```bash
# Test all services
npm run test

# Test specific service
cd frontend && npm test
cd backend && npm test
cd ml-engine && npm test
```

## Common Development Tasks

### Adding a New API Endpoint

**Backend routes/emotions.ts**
```typescript
// Add new route
router.get('/new-endpoint', async (req: Request, res: Response) => {
  try {
    // Your logic here
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});
```

### Adding a New MongoDB Model

**backend/src/models/NewModel.ts**
```typescript
import mongoose, { Schema, Document } from 'mongoose';

interface INewModel extends Document {
  field: string;
  // Add fields
}

const schema = new Schema<INewModel>({
  field: { type: String, required: true },
  // Add schema fields
});

export default mongoose.model<INewModel>('NewModel', schema);
```

### Adding a New React Component

**frontend/src/components/NewComponent.tsx**
```typescript
import React from 'react';

interface NewComponentProps {
  // Define props
}

const NewComponent: React.FC<NewComponentProps> = (props) => {
  return (
    <div>
      {/* Component JSX */}
    </div>
  );
};

export default NewComponent;
```

### Updating the Recommendation Algorithm

**ml-engine/src/services/recommendations.ts**

The recommendation engine uses weighted scoring:
- 70% Emotion Match (how well meme matches detected emotion)
- 30% Rating Score (meme quality)

```typescript
// Current weights
const WEIGHTS = {
  emotionMatch: 0.7,
  rating: 0.3,
};

// To adjust: modify weights and test impact
```

## Code Quality

### TypeScript
- Enable strict mode
- Use interfaces for all objects
- Avoid `any` type

### Style Guide
- Use 2-space indentation
- Use camelCase for variables/functions
- Use PascalCase for classes/components
- Add JSDoc comments for complex functions

### Linting
```bash
# Run linter (if configured)
npm run lint

# Fix auto-fixable issues
npm run lint:fix
```

## Git Workflow

```bash
# Always start from latest main
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/description

# Make atomic commits
git commit -m "type: description"
# Types: feat, fix, refactor, perf, docs, test, style

# Push and create PR
git push origin feature/description
```

## Testing Guidelines

### Frontend Tests
```typescript
// Test component rendering
test('renders emotion display', () => {
  render(<EmotionDisplay primaryEmotion={emotion} allEmotions={[]} />);
  expect(screen.getByText('Happy')).toBeInTheDocument();
});
```

### Backend Tests
```typescript
// Test API endpoint
test('GET /api/memes returns memes', async () => {
  const res = await request(app).get('/api/memes');
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body.data)).toBe(true);
});
```

## Performance Optimization

### Frontend
- Memoize expensive computations
- Lazy load heavy libraries
- Optimize image with proper formats
- Use virtual scrolling for large lists

### Backend
- Index frequently queried fields
- Implement request caching
- Use pagination for large datasets
- Optimize database queries

### ML Engine
- Pre-load models on startup
- Batch process recommendations
- Use efficient algorithms for scoring

## Documentation

Add documentation for:
- New features
- Complex algorithms
- API changes
- Configuration options

Format: JSDoc comments in code + README updates

## Security Practices

- Validate all inputs
- Sanitize user data
- Use environment variables for secrets
- Limit API request rates
- Hash sensitive data

## Deployment

Ready to deploy? Follow [DEPLOYMENT.md](DEPLOYMENT.md)

## Getting Help

- Check existing issues/discussions
- Ask in team channels
- Review related code
- Test hypotheses locally first

## Hackathon-Specific Tips

1. **Focus on Level 1 First**: Get basic emotion detection and recommendations working
2. **User Experience**: Make the UI intuitive and responsive
3. **Demo Quality**: Pre-load models, test with good lighting
4. **Documentation**: Write clear README and quick start
5. **Error Handling**: Handle edge cases gracefully
6. **Performance**: Optimize for demo speed

## Roadmap Implementation

### Level 1 (MVP)
- ✅ Basic emotion detection
- ✅ Meme retrieval and ranking
- Live demonstration

### Level 2 (Advanced)
- [ ] Compound emotion detection
- [ ] Better meme ranking algorithm
- [ ] Explanation generation
- [ ] Trending memes

### Level 3 (Future)
- [ ] Dynamic meme generation
- [ ] Caption generation (OpenAI/Replicate)
- [ ] Cultural adaptation
- [ ] User learning/personalization

## Code Review Checklist

Before submitting code:
- [ ] Tests pass locally
- [ ] No console errors/warnings
- [ ] Code follows style guide
- [ ] Documentation updated
- [ ] Commits are atomic
- [ ] Features are isolated

## Questions?

Create an issue or reach out to the team. Happy coding! 🚀
