# Product Requirements Document (PRD): Website Ucapan Selamat Ulang Tahun Interaktif

| Atribut Dokumen      | Keterangan                                                                                                           |
| :------------------- | :------------------------------------------------------------------------------------------------------------------- |
| **Nama Produk**      | Interactive Birthday Greeting Web App (Edisi Pastel Lavender)                                                        |
| **Versi**            | 1.1 (Integrasi Serverless API & MongoDB Atlas)                                                                       |
| **Platform Target**  | Mobile Web (_Mobile-First_, responsif di iOS Safari & Android Chrome)                                                |
| **Tech Stack Utama** | React, Tailwind CSS, Web Audio API, HTML5 Canvas, Lucide React, Vercel Serverless Functions (Node.js), MongoDB Atlas |
| **Bahasa Antarmuka** | Bahasa Indonesia                                                                                                     |

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Aplikasi ini adalah website satu halaman (_Single Page Application_) bergaya _storytelling_ interaktif yang dirancang untuk menyampaikan ucapan selamat ulang tahun secara personal dan berkesan. Tata letak dioptimalkan untuk tampilan ponsel karena tautan utamanya dibagikan melalui aplikasi pesan instan seperti WhatsApp.

**Tujuan Utama:**

- **Pengalaman Emosional & Interaktif:** Menyajikan alur kejutan bertahap (5 fase) yang mengajak penerima berinteraksi langsung di setiap layar.
- **Personalisasi Cepat:** Memudahkan pengirim mengubah nama penerima, usia, nama pengirim, dan nomor WhatsApp langsung dari antarmuka tanpa mengedit kode sumber.
- **Persistensi Data Ringan (Serverless):** Menyimpan harapan yang dituliskan penerima pada fitur _Lentera Harapan_ secara permanen di **MongoDB Atlas** melalui **Serverless API** dalam satu repositori proyek yang sama, tanpa perlu menyewa atau mengelola server _backend_ terpisah.

---

## 2. Target Pengguna (User Personas)

1. **Pengirim (Creator / Sender):** Individu yang ingin memberikan kejutan ulang tahun digital yang lebih personal daripada sekadar pesan teks atau gambar statis. Membutuhkan proses penyesuaian konten (nama, foto kenangan, dan isi surat) yang praktis serta ingin dapat membaca kembali harapan yang ditulis oleh penerima.
2. **Penerima (Recipient):** Orang yang berulang tahun dan membuka tautan dari ponselnya. Mengharapkan visual yang estetik, animasi yang halus, navigasi yang jelas, serta tombol praktis untuk membalas ucapan.

---

## 3. Spesifikasi Desain & Identitas Visual (UI/UX)

- **Pendekatan Tata Letak:** _Mobile-First_ dengan lebar optimal `360px–430px` dan tetap tampil rapi dalam bingkai vertikal terpusat saat dibuka di layar desktop.
- **Palet Warna — Ungu Muda Pastel (_Lavender & Lilac_):**
  - **Latar Belakang Utama:** Gradasi lembut _soft lavender_ dan putih mutiara (`#FAF5FF`, `#F5F3FF`, `#EDE9FE`, `#DDD6FE`) agar tampak cerah, bersih, dan hangat tanpa nuansa ungu terong gelap.
  - **Warna Aksen & Tombol:** Gradasi _lilac_ (`#A78BFA` hingga `#C084FC`) dengan teks utama abu-abu gelap (`#1E293B`) demi keterbacaan optimal.
  - **Elemen Dekoratif:** Konfeti, pita kado, kue ulang tahun 2 tingkat, ilustrasi Polaroid, dan lentera harapan menggunakan kombinasi warna ungu muda, putih mutiara, serta sentuhan _pink_ pastel tipis.
- **Prinsip Animasi:** Transisi antar-tahap menggunakan efek _fade-slide_ yang halus, umpan balik ketukan (_active scale_), nyala api lilin yang bergoyang, serta gerakan melayang ringan pada kotak kado dan lentera.

---

## 4. Alur Pengguna & Kebutuhan Fungsional

### 4.1 Alur Utama (5 Tahap Interaktif)

| Tahap       | Nama Fitur                                                | Deskripsi Interaksi & Animasi                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------- | :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Tahap 1** | **Layar Pembuka (Pemicu Kejutan & Musik)**                | Menampilkan ilustrasi kotak kado bertema lavender dengan tombol **Buka Kejutan**. Klik pertama memicu ledakan konfeti (HTML5 Canvas), memulai melodi musik latar lembut (Web Audio API) sesuai aturan _autoplay_ browser modern, dan membuka Tahap 2.                                                                                                                                                                                                   |
| **Tahap 2** | **Momen Tiup Lilin Interaktif**                           | Menampilkan ilustrasi kue 2 tingkat dengan 3 lilin menyala. Pengguna dapat mengetuk masing-masing lilin atau menekan tombol **Tiup Semua Lilin Sekaligus**. Saat semua padam, muncul animasi asap tipis, konfeti perayaan, dan judul _"Selamat Ulang Tahun, [Nama]!"_ beserta usianya.                                                                                                                                                                  |
| **Tahap 3** | **Galeri Kenangan (Polaroid 3D Flip)**                    | Menampilkan kartu kenangan bergaya Polaroid yang dapat digeser (_swipe_) atau dinavigasi melalui tombol panah dan indikator titik. Ketukan pada kartu memicu animasi putar 3D (_3D flip_) untuk membaca pesan rahasia di balik kartu.                                                                                                                                                                                                                   |
| **Tahap 4** | **Surat Ucapan & Mini-Interaksi Lucu**                    | Menampilkan kartu surat utama dengan efek mesin ketik (_typewriter_) dilengkapi tombol **Tampilkan Semua**. Di bawahnya terdapat mini-interaksi hadiah dengan tombol penolakan yang bergerak menghindar saat diklik dan tombol penerimaan yang memicu konfeti hati serta pesan klaim hadiah.                                                                                                                                                            |
| **Tahap 5** | **Lentera Harapan (Terintegrasi MongoDB) & Balas Ucapan** | Memuat daftar harapan yang sebelumnya tersimpan dari database (`GET /api/wishes`) dan menyediakan formulir bagi penerima untuk mengirim harapan baru (`POST /api/wishes`). Setiap harapan yang terkirim tersimpan permanen di MongoDB Atlas sekaligus muncul sebagai lentera ungu muda yang terbang ke langit. Bagian bawah menyediakan tombol **Balas Ucapan via WhatsApp** (tautan `wa.me` dengan pesan otomatis) dan tombol **Putar Ulang Kejutan**. |

### 4.2 Fitur Utilitas & Personalisasi

- **Modal "Edit Nama" Real-Time:** Tombol di pojok kanan atas layar membuka formulir ringkas untuk mengubah Nama Penerima, Usia Baru, Nama Pengirim, dan Nomor WhatsApp (format awalan `62`) dengan pembaruan langsung pada seluruh tahap.
- **Kontrol Audio (Mute / Unmute):** Tombol musik di bilah atas selalu aktif agar penerima dapat mematikan atau menyalakan kembali melodi kapan saja.
- **Indikator Progres 5 Tahap:** Bilah progres di bagian paling atas menampilkan posisi tahap saat ini sekaligus memungkinkan pengguna kembali ke tahap sebelumnya yang telah dilalui.

---

## 5. Arsitektur Teknis, Serverless API & Database

### 5.1 Arsitektur Sistem & Struktur Folder

Frontend React dan Backend Serverless digabungkan dalam **1 repositori proyek** yang di-_deploy_ di Vercel. Aplikasi React tidak terhubung langsung ke MongoDB dari browser, melainkan melalui perantara _endpoint_ `/api/wishes`:

```text
Aplikasi React (Browser HP) ──▶ Vercel Serverless API (/api/wishes) ──▶ MongoDB Atlas (Cloud DB)
```

**Struktur Folder Proyek:**

```text
birthday-app/
├── api/
│   └── wishes.js          # Serverless Function (GET & POST ke MongoDB Atlas)
├── src/
│   └── App.jsx            # Aplikasi Frontend React + Tailwind CSS
├── .env.local             # Menyimpan MONGODB_URI untuk pengujian lokal (tidak di-commit)
└── package.json           # Dependensi proyek termasuk driver resmi `mongodb`
```

### 5.2 Spesifikasi Frontend

- **Framework Frontend:** React berbasis komponen fungsional dengan _hooks_ (`useState`, `useEffect`, `useRef`, `useCallback`).
- **Styling & Animasi:** Tailwind CSS untuk tata letak responsif dan palet warna, dipadukan dengan CSS _keyframes_ kustom untuk efek 3D flip (`preserve-3d`, `backface-visibility`), nyala api lilin, asap, kilau bintang, dan lentera melayang.
- **Mesin Audio:** Web Audio API bawaan browser mensintesis melodi _Happy Birthday_ bergaya kotak musik (_sine_ dan _triangle oscillator_) sehingga tidak bergantung pada file MP3 eksternal.
- **Sistem Partikel:** HTML5 Canvas API merender konfeti persegi dan bentuk hati dengan animasi `requestAnimationFrame`.
- **Struktur Konfigurasi Kode:**
  - `DEFAULT_CONFIG`: Menyimpan data bawaan berupa `recipientName`, `senderName`, `age`, `whatsappNumber`, `letterText`, dan `specialGiftMessage`.
  - `MEMORIES_DATA`: Array objek berisi daftar kenangan Polaroid (`id`, `date`, `title`, `theme`, `illustration`, `secretNote`).

### 5.3 Spesifikasi Serverless API (`api/wishes.js`)

- **Runtime:** Node.js Serverless Function (Vercel).
- **Manajemen Koneksi:** Menggunakan _driver_ resmi `mongodb` dengan pola **connection caching** (`cachedClient` & `cachedDb`) agar koneksi ke MongoDB Atlas tetap efisien dan tidak melebihi batas kuota paket gratis (_Free Tier_).

**Kontrak Endpoint:**

| Method  | Endpoint      | Fungsi                                                                                              | Status Code                                                   |
| :------ | :------------ | :-------------------------------------------------------------------------------------------------- | :------------------------------------------------------------ |
| `GET`   | `/api/wishes` | Mengambil maksimal 20 daftar harapan terbaru dari MongoDB (diurutkan dari terbaru `createdAt: -1`). | `200 OK`, `500 Internal Server Error`                         |
| `POST`  | `/api/wishes` | Memvalidasi input dan menyimpan dokumen harapan baru ke MongoDB Atlas.                              | `201 Created`, `400 Bad Request`, `500 Internal Server Error` |
| Lainnya | `/api/wishes` | Menolak metode HTTP selain `GET` dan `POST`.                                                        | `405 Method Not Allowed`                                      |

**Contoh Payload `POST /api/wishes`:**

```json
{
  "recipientName": "Eka Indrysari",
  "wishText": "Semoga tahun ini selalu sehat, bahagia, dan semua impian tercapai!"
}
```

### 5.4 Skema Database MongoDB Atlas

- **Nama Database:** `birthday_app`
- **Nama Collection:** `wishes`

**Struktur Dokumen JSON:**

```json
{
  "_id": "ObjectId('674ab1234567890abcdef123')",
  "recipientName": "Eka Indrysari",
  "wishText": "Semoga tahun ini selalu sehat, bahagia, dan semua impian tercapai!",
  "createdAt": "2026-11-30T12:04:00.000Z"
}
```

---

## 6. Kebutuhan Non-Fungsional

- **Performa:** Waktu muat awal (_First Contentful Paint_) di bawah 2 detik pada jaringan seluler 4G; pemanggilan API `GET /api/wishes` dilakukan secara asinkron tanpa memblokir animasi antarmuka.
- **Kompatibilitas:** Berjalan stabil di Google Chrome (Android), Safari (iOS), serta _in-app browser_ WhatsApp dan Instagram.
- **Keamanan & Privasi:**
  - Kredensial database (`MONGODB_URI`) **wajib** disimpan sebagai _Environment Variable_ di sisi server (`.env.local` untuk lokal dan dashboard Vercel untuk produksi) dan tidak boleh terekspos ke sisi klien/browser.
  - Validasi sisi server di `api/wishes.js` menolak input `wishText` yang kosong atau hanya berisi spasi.
  - Pengaturan _Network Access_ di MongoDB Atlas membuka akses `0.0.0.0/0` agar alamat IP dinamis dari Vercel Serverless dapat terhubung dengan aman menggunakan autentikasi _username/password_.
- **Pengembangan & Deployment:**
  - Pengujian lokal menjalankan frontend sekaligus folder `api/` menggunakan perintah `npx vercel dev`.
  - _Deployment_ produksi di-hosting melalui **Vercel** dengan protokol HTTPS otomatis.

---

## 7. Kriteria Penerimaan (Acceptance Criteria)

- [ ] Klik tombol **Buka Kejutan** pada Tahap 1 berhasil memutar melodi musik tanpa error di browser seluler dan memicu ledakan konfeti.
- [ ] Seluruh lilin pada Tahap 2 dapat dipadamkan melalui sentuhan satu per satu maupun tombol tiup sekaligus, lalu memicu transisi judul ucapan.
- [ ] Kartu Polaroid pada Tahap 3 berputar mulus 180 derajat tanpa teks terbalik (_mirrored_) dan mendukung gestur geser (_swipe_).
- [ ] Perubahan data melalui modal **Edit Nama** langsung memperbarui teks di Tahap 1, Tahap 2, Tahap 4, serta tautan WhatsApp pada Tahap 5.
- [ ] Pengiriman formulir pada Tahap 5 (Lentera Harapan) memanggil `POST /api/wishes`, mengembalikan status `201`, menyimpan dokumen ke MongoDB Atlas, dan menampilkan animasi lentera.
- [ ] Saat halaman di-_refresh_ atau dibuka kembali, daftar harapan yang tersimpan di MongoDB berhasil dimuat melalui `GET /api/wishes`.
- [ ] Pengiriman teks harapan kosong ditolak oleh API dengan status `400 Bad Request`, dan `MONGODB_URI` tidak pernah terlihat pada _source code_ atau _network tab_ browser.
- [ ] Tombol **Balas Ucapan via WhatsApp** membuka aplikasi WhatsApp dengan format nomor tujuan dan pesan teks ter-_encode_ (`encodeURIComponent`) yang valid.
- [ ] Tidak terjadi _horizontal scroll_ yang tidak disengaja pada layar ponsel selebar `360px`.

---

## 8. Pengembangan Selanjutnya (Future Roadmap / v2.0)

- **Deteksi Tiupan Mikrofon:** Integrasi `navigator.mediaDevices.getUserMedia` agar penerima dapat memadamkan lilin dengan meniup langsung ke mikrofon ponsel.
- **Shareable URL Parameters:** Menyimpan hasil perubahan dari modal **Edit Nama** ke dalam parameter URL (contoh: `?to=Eka Indrysari&age=27`) sehingga pengirim cukup menyalin tautan baru tanpa melakukan _deploy_ ulang.
- **Unggah Foto & Audio Kustom:** Penambahan antarmuka praktis untuk mengganti ilustrasi Polaroid dengan foto pribadi serta melodi kotak musik dengan file lagu MP3 pilihan.
- **Rate Limiting & Moderasi Harapan:** Menambahkan pembatasan pengiriman (_rate limiting_) pada `api/wishes.js` serta fitur hapus/moderasi harapan bagi pengirim.
