import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/medications', (req, res) => {
  res.json([
    { id: 1, name: 'Saxenda®', generic: 'Liraglutida', price: 299 },
    { id: 2, name: 'Ozempic®', generic: 'Semaglutida', price: 349 },
    { id: 3, name: 'Mounjaro®', generic: 'Tirzepatida', price: 399 },
    { id: 4, name: 'Xenical®', generic: 'Orlistat', price: 89 },
  ]);
});

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
});
