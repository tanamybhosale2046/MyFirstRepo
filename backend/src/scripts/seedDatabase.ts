import Meme from '../models/Meme';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Sample meme data for Level 1
const sampleMemes = [
  {
    title: 'When you finally understand the assignment',
    url: 'https://via.placeholder.com/400x300?text=Happy+Meme+1',
    category: ['success', 'achievement'],
    emotions: { happy: 0.9, surprised: 0.3, neutral: 0.1 },
    tags: ['achievement', 'success', 'happy'],
    rating: 4.5,
  },
  {
    title: 'Me on Monday morning',
    url: 'https://via.placeholder.com/400x300?text=Sad+Meme+1',
    category: ['relatable', 'mood'],
    emotions: { sad: 0.8, neutral: 0.2 },
    tags: ['monday', 'tired', 'sad'],
    rating: 4.2,
  },
  {
    title: 'When someone takes the last slice',
    url: 'https://via.placeholder.com/400x300?text=Angry+Meme+1',
    category: ['relatable', 'food'],
    emotions: { angry: 0.85, sad: 0.2 },
    tags: ['food', 'angry', 'betrayal'],
    rating: 4.3,
  },
  {
    title: 'Plot twist ending',
    url: 'https://via.placeholder.com/400x300?text=Surprised+Meme+1',
    category: ['reaction', 'twist'],
    emotions: { surprised: 0.95, happy: 0.2 },
    tags: ['twist', 'surprised', 'reaction'],
    rating: 4.7,
  },
  {
    title: 'That One Person At The Party',
    url: 'https://via.placeholder.com/400x300?text=Disgusted+Meme+1',
    category: ['funny', 'party'],
    emotions: { disgusted: 0.8, angry: 0.3 },
    tags: ['party', 'disgusted', 'funny'],
    rating: 4.1,
  },
  {
    title: 'When you see a spider',
    url: 'https://via.placeholder.com/400x300?text=Fearful+Meme+1',
    category: ['reaction', 'scary'],
    emotions: { fearful: 0.9, surprised: 0.4 },
    tags: ['spider', 'fear', 'scary'],
    rating: 4.4,
  },
  {
    title: 'Just vibing',
    url: 'https://via.placeholder.com/400x300?text=Neutral+Meme+1',
    category: ['mood', 'chill'],
    emotions: { neutral: 0.8, happy: 0.2 },
    tags: ['vibing', 'chill', 'neutral'],
    rating: 3.9,
  },
  {
    title: 'Trying to be productive',
    url: 'https://via.placeholder.com/400x300?text=Happy+Meme+2',
    category: ['relatable', 'motivation'],
    emotions: { happy: 0.75, surprised: 0.25 },
    tags: ['productive', 'motivation', 'happy'],
    rating: 4.0,
  },
  {
    title: 'When your code finally works',
    url: 'https://via.placeholder.com/400x300?text=Happy+Meme+3',
    category: ['tech', 'coding'],
    emotions: { happy: 0.95, surprised: 0.3 },
    tags: ['coding', 'success', 'programmer'],
    rating: 4.8,
  },
  {
    title: 'Debugging at 3 AM',
    url: 'https://via.placeholder.com/400x300?text=Sad+Meme+2',
    category: ['tech', 'programmer'],
    emotions: { sad: 0.85, angry: 0.3 },
    tags: ['debugging', 'tired', 'programmer'],
    rating: 4.6,
  },
];

async function seedDatabase() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/meme-guesser';
    
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing memes
    await Meme.deleteMany({});
    console.log('Cleared existing memes');

    // Insert sample memes
    const result = await Meme.insertMany(sampleMemes);
    console.log(`✓ Seeded ${result.length} memes successfully`);

    await mongoose.disconnect();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
