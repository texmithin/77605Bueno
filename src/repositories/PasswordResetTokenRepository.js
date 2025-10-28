import { passwordResetTokenDAO } from '../dao/PasswordResetTokenDAO.js';
export class PasswordResetTokenRepository {
  create(d){ return passwordResetTokenDAO.create(d); }
  findValidByUser(uid){ return passwordResetTokenDAO.findValidByUser(uid); }
  findByUserAndHash(uid, h){ return passwordResetTokenDAO.findByUserAndHash(uid, h); }
  markUsed(id){ return passwordResetTokenDAO.markUsed(id); }
}
export const passwordResetTokenRepository = new PasswordResetTokenRepository();
