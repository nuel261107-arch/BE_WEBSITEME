import { applyCors } from '../lib/cors.js';

export default function handler(req, res) {
  if (applyCors(req, res)) return;

  let db = null;
  try {
    const u = new URL(process.env.DATABASE_URL);
    db = { host: u.hostname, port: u.port, user: u.username };
  } catch {}

  return res.status(200).json({
    status: 'ok',
    service: 'medan-explore-backend',
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    db
  });
}
