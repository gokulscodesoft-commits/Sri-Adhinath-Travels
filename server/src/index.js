import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import bookingRoutes from './routes/bookings.js';

const app = express();
const port = process.env.PORT || 5000;
app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map(s => s.trim()), methods: ['GET', 'POST', 'PATCH'], allowedHeaders: ['Content-Type', 'x-admin-key'] }));
app.use(express.json({ limit: '30kb' }));
app.use('/api/bookings', rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: 'draft-7', legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'Sri Adhinath Travels API' }));
app.use('/api/bookings', bookingRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err?.name === 'ValidationError') return res.status(400).json({ message: 'Please check the booking details and try again.' });
  res.status(500).json({ message: 'Something went wrong. Please call or WhatsApp the travel team.' });
});

try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sri_adhinath_travels');
  console.log('MongoDB connected');
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  console.error('Set MONGODB_URI in server/.env and restart the API.');
}
app.listen(port, () => console.log(`Sri Adhinath Travels API listening on ${port}`));
