const express = require('express');
const cors = require('cors');

const app = express();
const allowedOrigins = new Set(
  [process.env.FRONTEND_ORIGIN, 'http://localhost:5173'].filter(Boolean)
);

app.use(cors({
  origin(origin, callback) {
    callback(null, !origin || allowedOrigins.has(origin));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Authorization', 'Content-Type']
}));
app.use(express.json());

app.use('/api', require('./routes/auth'));
app.use('/api/kategori', require('./routes/kategori'));
app.use('/api/destinasi', require('./routes/destinasi'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/review', require('./routes/review'));
app.use('/api/pertanyaan', require('./routes/pertanyaan'));

module.exports = app;
