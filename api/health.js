import { applyCors } from '../lib/cors.js';

export default function handler(req, res) {
  if (applyCors(req, res)) return;

  const fo = process.env.FRONTEND_ORIGIN;
  return res.status(200).json({
    status: 'ok',
    frontendOrigin: fo === undefined ? null : JSON.stringify(fo),
    panjang: fo ? fo.length : 0,
    cocok: fo === 'https://fe-websiteme.vercel.app'
  });
}
