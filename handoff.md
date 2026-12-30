# Handoff — Numera Web Calculator

Terakhir diperbarui: 24 Oktober 2026

## Ringkasan

Numera adalah kalkulator web single-page (HTML + CSS + Vanilla JS, tanpa build step)
dengan tema dark minimalist/futuristic neumorphism sesuai `design_guidelines.md`.
Seluruh fitur MVP pada `product_requirement_document.md` sudah selesai dan
diverifikasi otomatis memakai Playwright.

- **Produksi:** https://numera-calculator-seven.vercel.app
- **Project Vercel:** `ryuuzevs-projects/numera-calculator`
- **Inspector deploy terakhir:** https://vercel.com/ryuuzevs-projects/numera-calculator/8Lw54kRWXcAREaPLMSB8gL4itn5s
- **Graph index (codebase-memory):** `.codebase-memory/graph.db.zst` (86 nodes, 184 edges)

## Fitur yang sudah selesai

### Kalkulasi
- Aritmatika dasar: tambah, kurang, kali, bagi (evaluasi kiri-ke-kanan seperti kalkulator standar).
- Persentase (`%`), termasuk persentase dari nilai sebelumnya (contoh `200 + 10 % = 220`).
- Toggle nilai positif/negatif (`+/−`).
- Pembagian dengan nol: menampilkan `Cannot divide by 0`, operator dikunci sampai `AC` atau input angka baru.
- Presisi floating point: hasil dibulatkan `parseFloat(value.toFixed(8))` sehingga `0.1 + 0.2 = 0.3`.
- Pencegahan lebih dari satu titik desimal dan pembatasan 15 digit input.
- Format ribuan (contoh `1,000,000`) dengan `font-variant-numeric: tabular-nums`.

### Display
- Main display + sub-display ekspresi berjalan (`12 + 5`), dan ekspresi final setelah `=` (`12 + 5 =`).
- Auto-scale ukuran font berdasarkan panjang hasil (3 tingkat + mode error).
- Ekspresi panjang dipotong dengan ellipsis, bukan merusak layout.

### Kontrol & keyboard
- `AC` (reset seluruh sesi), `C` (hapus input aktif), `⌫` (backspace).
- Keyboard: `0–9`, `.`/`,`, `+ - * /`, `Enter`/`=`, `Backspace`, `Delete` (clear entry), `Esc`/`c`/`C` (AC), `%`.
- Tombol yang diklik mouse tidak menyimpan fokus, sehingga `Enter` tetap berarti sama dengan.
- Feedback visual hover/pressed instan + animasi kedip saat shortcut keyboard dipakai.

### Riwayat kalkulasi
- Drawer slide-in dari kanan berisi maksimal 20 perhitungan terakhir.
- Klik item untuk memuat kembali hasilnya ke display.
- Hapus seluruh riwayat (`Clear history`) + empty state.
- Persisten di `localStorage` (`numera.history.v1`), bertahan setelah reload.
- Badge jumlah item pada tombol History.

### UI/UX & aksesibilitas
- Layout hero split responsif: desktop 2 kolom, mobile 1 kolom; teruji di 320, 390, 1024, 1280, 1440 px tanpa overflow horizontal.
- Orbs 3D, dot-grid, dan wave ribbon dekoratif (`aria-hidden`), semuanya CSS/SVG tanpa aset raster.
- Kontras teks lolos WCAG AA (rasio terendah 4.94:1).
- Fokus keyboard terlihat (`:focus-visible`), urutan tab sesuai visual.
- Drawer memakai `role="dialog"`, `aria-modal`, `aria-labelledby`/`aria-describedby`, focus trap, `Esc` untuk menutup, dan mengembalikan fokus ke pemicu.
- Latar `.page` diberi `inert` saat drawer terbuka.
- Tombol History mengumumkan jumlah item, live region mengumumkan "History cleared.".
- Target sentuh ≥44 px pada perangkat `pointer: coarse`.
- Mendukung `prefers-reduced-motion`, `color-scheme: dark`, dan `aria-keyshortcuts`.

## File yang dibuat / dimodifikasi

| File | Status | Keterangan |
| :--- | :--- | :--- |
| `index.html` | Baru | Struktur semantik: topbar, hero split, kalkulator, drawer riwayat, live region, ikon SVG inline. |
| `styles.css` | Baru | Design tokens, background orbs/grid/ribbon, styling keypad neumorphic, drawer, breakpoint 940/600 px, aturan a11y & reduced motion. |
| `app.js` | Baru | State machine kalkulator, edge cases, keyboard handler, renderer riwayat, localStorage, manajemen fokus drawer. |
| `vercel.json` | Baru | Header keamanan (`nosniff`, `DENY`, `Referrer-Policy`) dan cache revalidate untuk CSS/JS. |
| `.vercelignore` | Baru | Mengecualikan dokumen internal (`*.md`, config Vercel) dari deployment. |
| `handoff.md` | Baru | Dokumen serah-terima ini. |
| `.codebase-memory/graph.db.zst` | Baru | Artifact indeks graph codebase-memory. |

Tidak ada perubahan pada `product_requirement_document.md`, `design_guidelines.md`, dan `agent_guidelines.md` — ketiganya tetap menjadi acuan sumber.

## Arsitektur singkat

`app.js` memakai satu objek `state` (bukan framework) dan render deklaratif:

```js
state = {
  current,        // string angka yang aktif
  previous,       // operand sebelumnya
  operator,       // '+', '-', '*', '/' atau null
  reset,          // true = digit berikutnya menimpa display
  error,          // mode error aktif
  errorMessage,
  lastExpression, // ekspresi final setelah '='
  history         // Array<{ expression, result }>
}
```

Alur utama: `handleAction` → mutasi state → `render()`.
Keyboard memanggil fungsi yang sama dengan klik tombol, sehingga perilaku konsisten.

## Menjalankan & deploy

```bash
# lokal
python -m http.server 8000
# buka http://localhost:8000

# deploy produksi
vercel deploy --prod --yes
```

CLI Vercel sudah terpasang global dan sesi login aktif di mesin pengembangan.

## Verifikasi yang sudah dilakukan

- 28/28 tes fungsional Playwright lulus: aritmatika, presisi float, bagi nol, desimal ganda, persen, sign, backspace, keyboard, format ribuan, batas digit, riwayat, persistensi, reload.
- 18/18 tes aksesibilitas/responsif lulus: inert background, focus trap, restore focus, label jumlah riwayat, live status, target sentuh 44 px, layout 320 px.
- Smoke test produksi: HTTP 200, aset CSS/JS termuat, `12+5*2 = 34`, riwayat berfungsi, font Inter termuat, tanpa error console.
- `node --check app.js` bersih.

## Batasan saat ini & langkah berikutnya

Sesuai bagian *Future Enhancements* pada PRD, belum diimplementasikan:

1. Scientific mode (akar, eksponen, trigonometri, logaritma).
2. Unit converter (mata uang, panjang, berat, suhu).
3. Theme switcher light/dark (saat ini hanya dark).

Catatan teknis:
- Riwayat disimpan per-browser/per-device; belum ada sinkronisasi akun.
- Breakpoint 941–1100 px masih 2 kolom sehingga chip shortcut bisa menjadi 2 baris; tidak mengganggu fungsi.
