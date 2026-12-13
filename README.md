# Personal Digital CV — Dian Nur Hidayah

Website **Personal Digital CV / Digital Portfolio** milik **Dian Nur Hidayah** (Mahasiswa Program Studi D4 Teknik Telekomunikasi, Politeknik Negeri Semarang) yang dikembangkan menggunakan metode **Vibe Coding (AI-Assisted Development)**.

## Deskripsi Website

Website ini merupakan portofolio digital satu halaman (*single-page portfolio*) bergaya **editorial magazine** dengan komposisi asimetris, kontras warna terstruktur, dan tipografi klasik-modern. Elemen visual disesuaikan untuk bidang pendidikan, teknik telekomunikasi, organisasi, dan media penyiaran.

Identitas warna utama menggunakan palet **Almond (`#F4DAD4`)**, **Dull Pink (`#DD8C96`)**, dan **Rhino (`#2E4060`)**, didukung warna hangat (`#FFF9F7`) serta perpaduan font **Bodoni Moda** (heading) dan **DM Sans** (body text).

## Tujuan Pembuatan

1. Memenuhi tugas mata kuliah **Manajemen Jaringan Telekomunikasi** (*Personal Digital CV — Build Your Own Digital Identity*).
2. Menyajikan profil akademik, pengalaman organisasi, pengalaman internship, karya produksi media, kemampuan, sertifikasi resmi, dan kontak profesional secara informatif, responsif, dan interaktif.
3. Menghadirkan identitas visual personal yang siap dipublikasikan secara publik melalui **GitHub** dan **Vercel**.

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik, aksesibilitas (`ARIA`), dan SEO dasar.
- **CSS3** — CSS Custom Properties (`variables`), CSS Grid & Flexbox asimetris, desain responsif (desktop, laptop, tablet, smartphone), serta animasi transisi halus.
- **Vanilla JavaScript (ES6+)** — Pengelolaan data terstruktur (proyek, kemampuan, sertifikat, dan opsi privasi kontak), modal interaktif, navigasi aktif berbasis *scroll*, menu *hamburger* mobile, serta fitur salin email.
- **Google Fonts** — *Bodoni Moda* dan *DM Sans*.

## Struktur Folder

```text
WEBSITE PORTOFOLIO/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── foto1.jpeg
│   │   ├── foto2.jpeg
│   │   └── foto3.jpeg
│   ├── icons/
│   │   └── favicon.svg
│   └── certificates/
│       ├── ccna-enterprise-networking.pdf
│       ├── ccna-introduction-to-networks.pdf
│       ├── ccna-switching-routing-wireless.pdf
│       ├── linux-unhatched.pdf
│       ├── operating-systems-basics.pdf
│       └── sertifikat-magang-tvri.png
└── README.md
```

## Cara Menjalankan Website Secara Lokal

Website ini adalah *static website* tanpa dependensi backend maupun database, sehingga dapat langsung dijalankan melalui browser atau server lokal sederhana:

### Opsi 1 — Menggunakan Python HTTP Server
Jalankan perintah berikut di terminal pada folder proyek:

```bash
python -m http.server 8080
```

Kemudian buka `http://localhost:8080` di browser.

### Opsi 2 — Menggunakan Live Server (VS Code)
1. Buka folder proyek di Visual Studio Code.
2. Klik kanan pada `index.html`, lalu pilih **Open with Live Server**.

### Opsi 3 — Membuka File Langsung
Klik dua kali file `index.html` untuk membukanya langsung di browser. (Disarankan menggunakan server lokal seperti Opsi 1 atau 2 agar seluruh fitur berjalan optimal).

## Publikasi ke GitHub dan Vercel

Website ini dirancang sebagai *static site* murni dan siap di-deploy tanpa konfigurasi build tambahan:

1. **Unggah ke GitHub (Public Repository):**
   ```bash
   git init
   git add .
   git commit -m "Initial Personal Digital CV"
   git branch -M main
   git remote add origin https://github.com/USERNAME/personal-digital-cv.git
   git push -u origin main
   ```
2. **Deploy ke Vercel:**
   - Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub.
   - Pilih **Add New → Project**, lalu hubungkan repository GitHub yang telah dibuat.
   - Pastikan *Framework Preset* berada pada **Other** (Static HTML/CSS/JS) dan *Output Directory* dibiarkan default.
   - Klik **Deploy** hingga URL `.vercel.app` aktif dan dapat diakses publik dari desktop maupun smartphone.

## Catatan Kustomisasi Cepat

Seluruh konfigurasi data dinamis berada di `js/script.js`:
- **Foto Proyek Asli:** Isi properti `image` pada objek di `PROJECTS_DATA` dengan path file di `assets/images/`.
- **Kontak Telepon Opsional:** Ubah `showOptionalPhone: true` di `SITE_CONFIG` jika ingin menampilkan nomor telepon secara publik.
- **Section Sertifikat:** Ubah `enableCertificatesSection: false` atau kosongkan `CERTIFICATES_DATA` apabila ingin menyembunyikan section sertifikat secara otomatis.

---

&copy; 2026 Dian Nur Hidayah. All Rights Reserved.
