import  User  from '../models/User.js';

export class UserDAO {
  create(data){ return User.create(data); }
  getByEmail(email){ return User.findOne({ email }); }
  getById(id){ return User.findById(id); }
  updatePassword(id, password){ return User.findByIdAndUpdate(id, { password }, { new: true }); }
}
export const userDAO = new UserDAO();
