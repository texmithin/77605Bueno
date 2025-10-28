import User from '../models/User.js';
import Cart from '../models/Cart.js';
import { createHash } from '../utils/hash.js';
import { userDTO } from '../dto/UserDTO.js';

// CRUD Usuarios (admin puede todo; el propio user podría editar su perfil con otra ruta si deseas)

export const listUsers = async (req, res) => {
  const users = await User.find().select('-password').populate('cart');
  res.json(users);
};

export const getUser = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id).select('-password').populate('cart');
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json(user);
};

export const createUser = async (req, res) => {
  const { first_name, last_name, email, age, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ error: 'Email ya registrado' });

  const cart = await Cart.create({ items: [] });
  const user = await User.create({
    first_name, last_name, email, age,
    password: createHash(password),
    cart: cart._id,
    role: role || 'user'
  });

  res.status(201).json({ id: user._id });
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const data = { ...req.body };
  if (data.password) data.password = createHash(data.password);
  const user = await User.findByIdAndUpdate(id, data, { new: true }).select('-password');
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json(user);
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const user = await User.findByIdAndDelete(id);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json({ status: 'deleted' });
};

export const current = async (req, res) => {
  res.json({ user: new UserDTO(req.user) });
};