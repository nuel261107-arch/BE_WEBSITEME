# Medan Explore Backend

Backend terpisah berbasis Vercel Functions, disiapkan untuk koneksi ke Supabase.
Folder ini belum menggantikan Express lama di `../WEBSITEME/server` dan belum dihubungkan ke
frontend; endpoint frontend yang sekarang tetap menggunakan backend lama.

## Struktur

```text
backend/
├── api/
│   └── health.js       # GET /api/health
├── lib/
│   ├── cors.js         # CORS berdasarkan FRONTEND_ORIGIN
│   └── supabase.js     # Supabase client server-side (lazy initialized)
├── .env.example
└── package.json
```

## Menjalankan lokal

1. Salin `.env.example` menjadi `.env.local`.
2. Isi `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, dan `FRONTEND_ORIGIN`.
3. Dari folder `backend`, jalankan:

   ```sh
   npm install
   npm run dev
   ```

   Perintah `dev` menggunakan Vercel CLI melalui `npx`. Endpoint health tersedia
   di `http://localhost:3000/api/health`.

`GET /api/health` hanya memeriksa apakah variabel Supabase tersedia. Endpoint ini
belum melakukan query atau menguji koneksi ke database.

## Deploy ke Vercel

Folder backend ini berada di luar repository WEBSITEME, sehingga deploy sebagai project terpisah.

### Dengan Vercel CLI

Dari folder backend, jalankan npx vercel untuk menautkan folder ini ke project Vercel, lalu jalankan npx vercel --prod untuk deploy production. Tambahkan SUPABASE_URL, SUPABASE_SECRET_KEY, dan FRONTEND_ORIGIN di Project Settings > Environment Variables sebelum deploy.

### Dengan integrasi Git Vercel

Buat repository Git terpisah yang isi root-nya adalah isi folder backend, lalu impor repository tersebut ke Vercel. Gunakan root directory default; jangan pilih folder ini sebagai subdirectory dari repository WEBSITEME karena folder backend berada di luar repository tersebut.

Vercel otomatis menemukan fungsi di folder api; endpoint health tersedia di /api/health.

Gunakan secret key server-side atau legacy service-role key hanya di environment Vercel. Jangan menaruhnya di frontend atau variabel VITE_*. Bila endpoint mulai mengubah atau membaca data, pastikan setiap route memeriksa autentikasi dan otorisasi yang sesuai sebelum menggunakan hak akses server.

## Menghubungkan ke frontend

Backend ini belum mengubah `../WEBSITEME/src/api.js`. Setelah backend dideploy, frontend perlu
menggunakan URL backend dan `FRONTEND_ORIGIN` perlu diisi dengan origin frontend
Vercel. Jangan menambahkan slash akhir pada `FRONTEND_ORIGIN`.
