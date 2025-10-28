
// src/config/passport.js
import dotenv from 'dotenv';
dotenv.config(); 
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import User from '../models/User.js';
import { isValidPassword } from '../utils/hash.js';

const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = process.env.COOKIE_NAME || 'token';

if (!JWT_SECRET) {
  console.error(' JWT_SECRET no definido. Crea/ajusta tu archivo .env en la raíz del proyecto (ecommerce-3d).');
  console.error('Ejemplo de .env:\nPORT=4000\nMONGODB_URI=mongodb://127.0.0.1:27017/ecommerce3d\nJWT_SECRET=miSuperClaveUltraSecreta123\nJWT_EXPIRES=2d\nCOOKIE_NAME=token');
  process.exit(1);
}


const cookieExtractor = (req) => {
  if (req && req.cookies && req.cookies[COOKIE_NAME]) return req.cookies[COOKIE_NAME];
  return null;
};
const jwtFromRequest = ExtractJwt.fromExtractors([
  cookieExtractor,
  ExtractJwt.fromAuthHeaderAsBearerToken()
]);


passport.use('login', new LocalStrategy(
  { usernameField: 'email', passwordField: 'password', session: false },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email }).populate('cart');
      if (!user) return done(null, false, { message: 'Usuario no encontrado' });
      if (!isValidPassword(password, user.password))
        return done(null, false, { message: 'Credenciales inválidas' });
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));


passport.use('jwt', new JwtStrategy(
  { jwtFromRequest, secretOrKey: JWT_SECRET },
  async (payload, done) => {
    try {

      const user = await User.findById(payload.id).populate('cart');
      if (!user) return done(null, false);
      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  }
));


passport.use('current', new JwtStrategy(
  { jwtFromRequest, secretOrKey: JWT_SECRET },
  async (payload, done) => {
    try {

      const userId = payload?.uid || payload?.id || payload?._id;
      if (!userId) return done(null, false);

      const user = await User.findById(userId).populate('cart');
      if (!user) return done(null, false);


      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  }
));

export default passport;
