import { applyCors } from '../lib/cors.js';
import db from '../server/db.js';

export default async function handler(req, res) {
  if (applyCors(req, res)) return;

  let koneksi;
  try {
    await db.query('select 1');
    koneksi = 'OK';
  } catch (err) {
    koneksi = 'GAGAL: ' + (err.code || '') + ' ' + err.message;
  }

  return res.status(200).json({ status: 'ok', koneksi });
}
