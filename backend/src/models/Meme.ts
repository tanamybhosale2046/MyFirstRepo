import mongoose, { Schema, Document } from 'mongoose';

interface IMeme extends Document {
  title: string;
  url: string;
  category: string[];
  emotions: {
    [emotion: string]: number;
  };
  tags: string[];
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

const memeSchema = new Schema<IMeme>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    category: {
      type: [String],
      default: [],
    },
    emotions: {
      happy: { type: Number, default: 0, min: 0, max: 1 },
      sad: { type: Number, default: 0, min: 0, max: 1 },
      angry: { type: Number, default: 0, min: 0, max: 1 },
      surprised: { type: Number, default: 0, min: 0, max: 1 },
      disgusted: { type: Number, default: 0, min: 0, max: 1 },
      fearful: { type: Number, default: 0, min: 0, max: 1 },
      neutral: { type: Number, default: 0, min: 0, max: 1 },
    },
    tags: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IMeme>('Meme', memeSchema);
