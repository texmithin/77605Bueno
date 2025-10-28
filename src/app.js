// src/app.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import './config/passport.js';
import router from './routes/index.js';

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

// Health base
app.get('/', (_, res) => res.json({ status: 'ok', name: 'ecommerce-3d' }));

// 🔧 PING de diagnóstico bajo /api
app.get('/api/ping', (_, res) => res.json({ ok: true }));

// Monta todas las rutas de la API
app.use('/api', router);

// 404
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));

export default app;

