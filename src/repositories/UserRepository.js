import { userDAO } from '../dao/UserDAO.js';
export class UserRepository {
  create(d){ return userDAO.create(d); }
  getByEmail(e){ return userDAO.getByEmail(e); }
  getById(id){ return userDAO.getById(id); }
  updatePassword(id,p){ return userDAO.updatePassword(id,p); }
}
export const userRepository = new UserRepository();
