import jwt from 'jsonwebtoken';

const { JWT_SECRET, JWT_EXPIRES = '2d' } = process.env;
if (!JWT_SECRET) {
  console.error('JWT_SECRET no definido en .env');
  process.exit(1);
}

export const signToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });

export const verifyToken = (token) =>
  jwt.verify(token, JWT_SECRET);
