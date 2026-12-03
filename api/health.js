import { applyCors } from '../lib/cors.js';

export default function handler(req, res) {
  if (applyCors(req, res)) return;

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ message: 'Method tidak diizinkan.' });
  }

  const supabaseConfigured = Boolean(
    process.env.SUPABASE_URL &&
    (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)
  );

  return res.status(200).json({
    status: 'ok',
    service: 'medan-explore-backend',
    supabaseConfigured
  });
}
