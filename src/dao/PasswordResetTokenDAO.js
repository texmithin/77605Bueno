import { PasswordResetToken } from '../models/PasswordResetToken.js';

export class PasswordResetTokenDAO {
  create(data){ return PasswordResetToken.create(data); }
  findValidByUser(userId){
    return PasswordResetToken.findOne({ user: userId, used: false, expiresAt: { $gt: new Date() } });
  }
  findByUserAndHash(userId, tokenHash){
    return PasswordResetToken.findOne({ user: userId, tokenHash, used: false, expiresAt: { $gt: new Date() } });
  }
  markUsed(id){ return PasswordResetToken.findByIdAndUpdate(id, { used: true }, { new: true }); }
}
export const passwordResetTokenDAO = new PasswordResetTokenDAO();
