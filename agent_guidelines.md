# Agent Implementation Guide: Web Calculator Application

Dokumen ini merupakan panduan teknis dan direktif bagi AI Agent / Developer Agent dalam mengimplementasikan aplikasi **Web Calculator Application**.

---

## 1. Context & Objectives

Agent bertugas membangun aplikasi web kalkulator interaktif berbasis browser secara *single-page application* (SPA). Implementation harus mematuhi dua dokumen panduan utama:
1. **`prd.md`**: Persyaratan fitur, alur kerja matematika, dan kemampuan aksesibilitas.
2. **`design.md`**: Spesifikasi visual, skema warna dark minimalist/neumorphism, serta gaya komponen.

---

## 2. Technical Stack Specifications

- **HTML Structure:** HTML5 Semantik (`<main>`, `<section>`, `<button>`, `<header>`).
- **Styling:** CSS3 modern / Tailwind CSS (menggunakan CSS variables untuk kemudahan pengelolaan warna dasar sesuai `design.md`).
- **Scripting:** Vanilla JavaScript (ES6+) atau Modern UI Library (React/Vue) tanpa dependensi eksternal berat.
- **Icons:** Inline SVG atau icon font ringan (Lucide Icons / Heroicons).

---

## 3. UI/UX & Design Tokens Checklist

Saat membangun komponen UI, Agent wajib menerapkan *design tokens* dari `design.md`:

| Token Category | Specification |
| :--- | :--- |
| **Canvas Background** | `#121316` |
| **Surface/Card Fill** | `#18191E` |
| **Primary Accent (Pill/Active)** | `#51555E` to `#3B3E45` |
| **Borders & Outlines** | `#383C45` (1px solid) |
| **Typography Primary** | Off-white `#FFFFFF`, Font: Sans-serif (Inter / Plus Jakarta Sans) |
| **Typography Muted** | `#9AA0A6` / `#CCCCCC` |
| **Border Radius** | Container: `24px`, Buttons: `9999px` (Pill) / `12px` - `16px` (Grid Keys) |

---

## 4. Key Logic & State Management Rules

Agent harus mengimplementasikan state machine sederhana untuk kalkulator:

### State Variables
- `currentInput` (string): Angka yang sedang diketik pada layar utama.
- `previousInput` (string/number): Angka hasil dari pengerjaan sebelumnya.
- `operator` (string | null): Operator matematika yang aktif (`+`, `-`, `*`, `/`).
- `history` (Array<{expression: string, result: string}>): Daftar 10–20 riwayat perhitungan terakhir.
- `shouldResetDisplay` (boolean): Flag untuk mereset tampilan layar setelah tombol operator atau sama dengan (`=`) ditekan.

### Calculation & Edge Cases Rules
1. **Division by Zero:** Jika pengguna membagi angka dengan `0`, tampilkan pesan `"Cannot divide by 0"` di main display, lalu nonaktifkan tombol operator sampai `AC` atau input baru ditekan.
2. **Floating Point Precision:** Jalankan sanitasi nilai desimal (misal: `0.1 + 0.2` harus dibulatkan dengan presisi wajar seperti `0.3`, bukan `0.30000000000000004`). Gunakan method pembulatan seperti `parseFloat(result.toFixed(8))`.
3. **Multiple Decimals:** Mencegah input lebih dari satu titik desimal (`.`) dalam satu angka `currentInput`.
4. **Display Truncation/Scaling:** Sesuaikan ukuran font (`font-size`) secara dinamis jika jumlah digit melebihi panjang maksimal kontainer display.

---

## 5. Keyboard Navigation & Accessibility (a11y)

Agent wajib menambahkan event listener `keydown` dengan pemetaan berikut:

| Key | Calculator Action |
| :--- | :--- |
| `0` - `9` | Input angka |
| `.` | Input desimal |
| `+`, `-`, `*`, `/` | Trigger operator terikat |
| `Enter` atau `=` | Eksekusi perhitungan (`calculate`) |
| `Backspace` | Hapus satu digit terakhir |
| `Escape` / `c` / `C` | Clear All (`AC`) |

---

## 6. Implementation Steps for Agent

1. **Phase 1: Project Setup & HTML Canvas**
   - Buat struktur layout utama dengan background `#121316` dan container kalkulator terpusat (*centered*).
2. **Phase 2: UI Styling & Neumorphic Elements**
   - Terapkan style tombol, layar display (sub-display dan main display), serta panel history sesuai spesifikasi `design.md`.
3. **Phase 3: Core Calculator Engine**
   - Tulis handler event klik tombol & kalkulasi matematika.
   - Terapkan penanganan edge cases (pembagian nol, titik ganda, penanganan desimal).
4. **Phase 4: Keyboard Event Listeners**
   - Sambungkan event `keydown` ke fungsi kalkulasi yang sama dengan UI.
5. **Phase 5: History Drawer & Testing**
   - Implementasikan panel riwayat yang menyimpan hasil kalkulasi dan dapat diklik kembali.
   - Lakukan pengujian fungsionalitas matematika sederhana hingga kompleks.