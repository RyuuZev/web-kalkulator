# Product Requirement Document (PRD): Web Calculator Application

## 1. Executive Summary
Dokumen ini mendefinisikan persyaratan produk untuk **Web Calculator Application**, sebuah aplikasi kalkulator berbasis web yang responsif, cepat, dan intuitif. Aplikasi ini dirancang untuk menyediakan fungsi kalkulasi matematika dasar hingga menengah dengan antarmuka yang bersih dan mudah digunakan di berbagai perangkat (desktop, tablet, dan mobile).

## 2. Product Goals & Objectives
- **Aksesibilitas:** Dapat diakses secara instan dari peramban web apa pun tanpa perlu instalasi.
- **Kemudahan Penggunaan:** Desain UI yang bersih, responsif, dan mudah dipahami dengan dukungan input keyboard.
- **Performa:** Waktu muat cepat (< 1 detik) dan proses kalkulasi *real-time*.

## 3. Target Audience
- **Pengguna Umum:** Seseorang yang membutuhkan kalkulasi aritmatika cepat sehari-hari.
- **Pelajar/Mahasiswa:** Membutuhkan kalkulator sederhana untuk memverifikasi perhitungan matematis dasar.
- **Profesional/Pekerja Kantor:** Membutuhkan kalkulator akses cepat di desktop saat bekerja.

## 4. Key Features & Functionality

### 4.1. Core Features (MVP)
1. **Aritmatika Dasar:**
   - Penjumlahan (`+`), Pengurangan (`-`), Perkalian (`*`), dan Pembagian (`/`).
   - Perhitungan persentase (`%`).
   - Toggle nilai positif/negatif (`+/-`).
   - Penanganan pembagian dengan nol (menampilkan pesan error seperti `"Cannot divide by 0"`).

2. **Layar & Tampilan Input (Display):**
   - **Main Display:** Menampilkan angka input saat ini atau hasil kalkulasi.
   - **Sub Display (History Indicator):** Menampilkan ekspresi/operasi yang sedang berjalan (contoh: `12 + 5`).
   - Penyesuaian ukuran font otomatis jika digit angka terlalu panjang.

3. **Kontrol Input:**
   - **Tombol Clear (C / AC):**
     - `C` (Clear): Menghapus angka input terakhir/saat ini.
     - `AC` (All Clear): Menghapus seluruh sesi hitungan dan riwayat sementara.
   - **Backspace/Delete:** Menghapus satu digit angka terakhir.
   - **Keyboard Support:** Mengizinkan penginputan langsung menggunakan tombol keyboard (angka `0-9`, operator `+ - * / =`, `Backspace`, `Enter`, `Escape`).

4. **Riwayat Kalkulasi (History Log):**
   - Panel/drawer riwayat untuk melihat hingga 10–20 transaksi perhitungan terakhir.
   - Fitur hapus riwayat (*Clear History*).
   - Opsi untuk mengklik item riwayat guna mengambil kembali nilai hasil kalkulasi.

### 4.2. Future Enhancements (Post-MVP)
- **Scientific Mode:** Penambahan fungsi eksponensial, akar kuadrat ($\sqrt{x}$), trigonometri ($\sin, \cos, \tan$), dan logaritma.
- **Unit Converter:** Fitur konversi mata uang, panjang, berat, dan suhu.
- **Theme Switcher:** Mode Gelap (Dark Mode) dan Mode Terang (Light Mode).

## 5. UI/UX Requirements
- **Layout:** Grid-based layout untuk tombol angka dan operator.
- **Responsif:** Tampilan menyesuaikan ukuran layar mobile (portrait) dan desktop.
- **Feedback Visual:** Efek hover, active/pressed state pada tombol untuk memberikan *micro-interaction* yang jelas.
- **Color Palette Guidance:** Referensi warna dapat merujuk pada `design.md` (Theme Dark Minimalist).

## 6. Technical & Non-Functional Requirements
- **Teknologi Frontend:** HTML5, CSS3/Tailwind CSS, JavaScript (Vanilla JS atau React/Vue).
- **Performa:**
  - *Lightweight* tanpa dependensi berat.
  - *Zero latency* saat penekanan tombol.
- **Aksesibilitas (a11y):**
  - Menggunakan elemen HTML semantik (`<button>`, `<main>`).
  - Dukungan navigasi tabindex/keyboard.
  - Kontras warna memadai sesuai standar WCAG AA.

## 7. Success Metrics
- **Kecepatan Muat:** *First Contentful Paint* (FCP) < 0.8 detik.
- **Retensi Pengguna:** Penggunaan berulang tanpa adanya laporan *bug* kalkulasi.