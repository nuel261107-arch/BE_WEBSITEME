# BE WEBME

Backend API Medan Explore berbasis Express dan Vercel Functions. Endpoint dan aturan bisnis disalin dari backend aplikasi sebelumnya.

## Lokal

1. Salin `.env.example` menjadi `.env` dan isi variabelnya.
2. Jalankan:

```sh
npm ci
npm run build
npm run dev
```

Health check tersedia di `/api/health`. API aplikasi berada di `/api` (login, register, destinasi, kategori, gallery, review, dan pertanyaan).

## Environment Variables di Vercel

- `DATABASE_URL`: connection string PostgreSQL dari Supabase.
- `JWT_SECRET`: secret acak yang kuat untuk JWT.
- `FRONTEND_ORIGIN`: origin frontend Vercel, tanpa slash di akhir.

## Deploy ke Vercel

- Root Directory: root project ini
- Framework Preset: Other
- Build Command dan Output Directory: tidak digunakan; `vercel.json` menonaktifkan output statis. Vercel membangun fungsi dari `api/`.

Jalankan `database.sql` hanya jika database baru atau sudah dicadangkan. Script tersebut menghapus tabel yang ada sebelum membuat ulang schema dan data contoh.
