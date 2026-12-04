import { applyCors } from '../lib/cors.js';

export default function handler(req, res) {
  if (applyCors(req, res)) return;

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ message: 'Method tidak diizinkan.' });
  }

  return res.status(200).json({
    status: 'ok',
    service: 'be-webme',
    databaseConfigured: Boolean(process.env.DATABASE_URL)
  });
}
