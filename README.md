# rapim-web

Web app untuk **RAPIM TelkomGroup**, satu aplikasi untuk dua peran:

- **Peserta** — tampilannya mengikuti app RAPIM TelkomGroup (Poppins, satu kolom selebar HP, bottom tab
  **Home · Feedback · Presence · Maps · Profile**):
  - Home: sapaan + jam, banner AKHLAK, grid *Explore RAPIM* (News, Rundown, Gallery, Content, Ask the BoE, Selfie)
  - Feedback: kartu survei dengan QR; Presence: tombol **SCAN QR CODE** (kamera + `BarcodeDetector` bila browser mendukung,
    selain itu QR milik sendiri) + lokasi browser; Maps: peta penuh + kartu **Go To Location**
  - Profile: My Attendance, Notifications (deep link `rapim://app/...` dibuka sebagai halaman web), Settings, Help & Support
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

## Versi online (Vercel)

1. Deploy backend lebih dulu (lihat README `rapim-api`, bagian *Versi lokal dan online*), catat URL-nya, misalnya `https://rapim-api.onrender.com`.
2. Ganti URL tujuan rewrite `/api/:path*` di `vercel.json` dengan URL backend tersebut, lalu commit.
3. Di Vercel: **Add New → Project → import repo `rapim-web`**. Framework terdeteksi sebagai Vite; tidak perlu environment variable.
4. Isi `CORS_ORIGINS` di backend dengan URL Vercel (mis. `https://rapim-web.vercel.app`).

`vercel.json` meneruskan `/api/*` ke backend, sehingga browser tetap melihat satu origin (sama seperti proxy Vite saat lokal
dan nginx di Docker). Aturan kedua mengarahkan semua path lain ke `index.html` agar refresh di `/admin/news` tidak 404.
Atur **Production Branch** di Vercel (Settings → Git) menjadi `master`, sehingga setiap push ke `master` otomatis dideploy; GitHub Actions (`.github/workflows/ci.yml`) menjalankan test dan build pada setiap push dan PR.

## Struktur

```
src/
  api/client.js        fetch + Bearer token + refresh otomatis saat 401 (satu refresh untuk banyak request)
  stores/auth.js       Pinia: sesi, login/register/logout, isAdmin
  router/index.js      route + guard (auth, guest, admin)
  layouts/             AttendeeLayout (top/bottom nav), AdminLayout (sidebar)
  views/attendee/      halaman peserta
  views/admin/         halaman admin
  components/          AppIcon (ikon garis + aksen merah), PageHeader, LoadState, QrCode, toast, useLoad, format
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
