import mongoose, { Schema, Document } from 'mongoose';

interface IFeedback extends Document {
  memeId: mongoose.Types.ObjectId;
  emotion: string;
  helpful: boolean;
  feedback?: string;
  userAgent?: string;
  createdAt: Date;
}

const feedbackSchema = new Schema<IFeedback>(
  {
    memeId: {
      type: Schema.Types.ObjectId,
      ref: 'Meme',
      required: true,
    },
    emotion: {
      type: String,
      required: true,
      enum: ['happy', 'sad', 'angry', 'surprised', 'disgusted', 'fearful', 'neutral'],
    },
    helpful: {
      type: Boolean,
      required: true,
    },
    feedback: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IFeedback>('Feedback', feedbackSchema);
