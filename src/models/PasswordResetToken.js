import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  tokenHash: String,
  expiresAt: Date,
  used: { type: Boolean, default: false }
}, { timestamps: true });

export const PasswordResetToken = mongoose.model('PasswordResetToken', schema);
