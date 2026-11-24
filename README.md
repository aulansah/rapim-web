# rapim-web

Web app untuk **RAPIM TelkomGroup**, satu aplikasi untuk dua peran:

- **Peserta**: beranda (AKHLAK + berita), rundown per hari, Ask the BoE (upvote), presensi (QR + peta geofence + check-in
  dengan lokasi browser), galeri, materi & survei, notifikasi (deep link `rapim://app/...` dibuka sebagai halaman web), profil & pengaturan.
- **Admin** (`/admin`): dashboard, kelola berita, rundown, jawab pertanyaan, kirim notifikasi, tambah foto galeri.

Backend: [`rapim-api`](../rapim-api) (Go + Fiber). Stack web: Vite, Vue 3 (`<script setup>`), Vue Router, Pinia, Leaflet, qrcode, Vitest.

## Menjalankan

```bash
# 1. jalankan backend dulu (di folder rapim-api)
docker compose up --build          # API di http://localhost:8080, data demo otomatis

# 2. web
npm install
npm run dev                        # http://localhost:5173 (proxy /api -> localhost:8080)
```

Akun demo (password `rapim12345`): `auldy@rapim.test` (peserta) dan `admin@rapim.test` (admin). Di halaman login ada tombol pengisi cepat.

Ganti alamat backend dengan `VITE_API_PROXY` (lihat `.env.example`).

## Struktur

```
src/
  api/client.js        fetch + Bearer token + refresh otomatis saat 401 (satu refresh untuk banyak request)
  stores/auth.js       Pinia: sesi, login/register/logout, isAdmin
  router/index.js      route + guard (auth, guest, admin)
  layouts/             AttendeeLayout (top/bottom nav), AdminLayout (sidebar)
  views/attendee/      halaman peserta
  views/admin/         halaman admin
  components/          LoadState, QrCode, VenueMap (Leaflet), toast, useLoad, format
tests/                 Vitest: api client (refresh, error 422, 204) dan helper format
```

Keputusan penting:
- **Same-origin `/api`**: dev memakai proxy Vite, production memakai nginx (`nginx.conf`), jadi tidak ada urusan CORS dan token tidak dikirim ke origin lain.
- **Refresh token**: kalau beberapa request kena 401 bersamaan, hanya satu `POST /api/auth/refresh` yang dikirim (rotasi di backend membuat refresh kedua gagal, jadi deduplikasi ini wajib).
- **Guard admin di UI hanya kenyamanan**; otorisasi sebenarnya di backend (`RequireRole("admin")` → 403).
- Token disimpan di `localStorage` agar sederhana. Untuk production yang lebih ketat: refresh token di cookie `HttpOnly`.

## Test & build

```bash
npm test            # Vitest
npm run build       # output ke dist/
docker build -t rapim-web .   # nginx, proxy /api ke service "api"
```
