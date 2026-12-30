# Design Specification: Minimalist Dark Web Design

Dokumen ini berisi spesifikasi sistem desain dan panduan antarmuka (UI/UX) berdasarkan referensi desain Landing Page berkonsep *Dark Minimalist / Futuristic Neumorphism*.

---

## 1. Concept & Visual Style
- **Style:** Modern Dark Mode, Minimalist, Subtle Neumorphism/Claymorphism, Glassmorphism Accent.
- **Vibe:** Sleek, Premium, High-Tech, Clean, Professional.
- **Key Visual Elements:**
  - Soft 3D Spheres (Orbs) dengan efek pencahayaan halus.
  - Subtle wave/curved gradient ribbons di bagian latar belakang bawah.
  - Grid pattern dan stardust/dots overlay ber-opacity rendah.
  - Rounded corners (sudut tumpul) pada kartu dan tombol.

---

## 2. Color Palette

### Base & Backgrounds
| Role | Color Code / Hex | Description |
| :--- | :--- | :--- |
| **Primary Canvas** | `#121316` | Dark Charcoal / Off-Black background utama |
| **Card / Surface Background** | `#18191E` | Surface gelap dengan kontras lembut |
| **Subtle Gradient (BG Overlay)** | `radial-gradient(circle at top right, #24272D, #121316)` | Efek pencahayaan lembut di latar belakang |

### Accents & Elements
| Role | Color Code / Hex | Description |
| :--- | :--- | :--- |
| **Primary Accent (Button Fill)** | `#51555E` to `#3B3E45` | Slate Grey (Pill button "Get Started") |
| **Secondary Accent (Outline)** | `#383C45` | Border/Stroke halus untuk tombol & kartu |
| **Lighting Overlay** | `#FFFFFF` (Opacity: 5% - 15%) | Highlight putih pada objek 3D dan garis gelombang |

### Typography Colors
| Role | Color Code / Hex | Description |
| :--- | :--- | :--- |
| **Text Primary** | `#FFFFFF` | Judul utama (Hero Heading) & Logo |
| **Text Secondary** | `#9AA0A6` | Sub-heading ("Clean. Modern. Effective.") |
| **Text Muted / Nav** | `#CCCCCC` | Navigasi menu & teks tombol sekunder |

---

## 3. Typography

- **Font Family:** Sans-Serif modern (Rekomendasi: `Inter`, `Plus Jakarta Sans`, atau `Poppins`).

| Element | Font Weight | Size (Desktop) | Letter Spacing | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| **Logo Icon / Text** | SemiBold (600) | 20px / 1.25rem | Normal | Auto |
| **Navigation Links** | Medium (500) | 14px / 0.875rem | Medium | Normal |
| **Hero Heading** | Bold (700) | 56px - 64px / 3.5rem - 4rem | Tight (-0.02em) | 1.1 |
| **Sub-heading** | Regular (400) | 20px - 24px / 1.25rem - 1.5rem | Normal | 1.4 |
| **CTA Buttons** | SemiBold (600) | 14px / 0.875rem | Normal | 1.0 |

---

## 4. Components & Layout Structuring

### A. Navigation Bar (Top)
- **Layout:** Flexbox (`justify-content: space-between`).
- **Left:** Circular Logo Icon (Solid off-white `#D1D5DB`).
- **Right:** Nav Items (`Home`, `About`, `Services`, `Portfolio`, `Contact`, `>`).
  - Font color: `#CCCCCC`.
  - Spacing: Gap `24px` - `32px`.

### B. Hero Section (Main Content)
- **Layout:** 2-Column Grid / Hero Split (Text sebelah kiri, Visual 3D sebelah kanan).
- **Text Group (Left Aligned):**
  - **H1:** `Minimalist Web Design`
  - **Subtitle:** `Clean. Modern. Effective.` (Warna lebih redup/muted)
  - **CTA Group:** Horizontal stack (Gap: `16px`).
    - *Primary Button ("Get Started"):* Pill shape (`border-radius: 9999px`), solid dark grey fill `#51555E`, white text.
    - *Secondary Button ("Learn More"):* Pill shape (`border-radius: 9999px`), transparent fill, thin outline `#383C45`, white text.

### C. Background Visual Assets & Floating Elements
1. **Top-Right 3D Sphere:** Large matte sphere dengan lighting dari kiri-atas ke kanan-bawah.
2. **Center-Right Small Sphere:** Mini sphere melayang dekat grid titik.
3. **Bottom-Left Sphere:** Sphere berukuran sedang di pojok kiri bawah.
4. **Bottom Wave Ribbon:** Curved gradient band melengkung dari tengah kanan ke kanan bawah dengan opacity halus.
5. **Background Texture Grid:** Matrix dots overlay halus di bagian kanan tengah/bawah.

---

## 5. UI Effects & Design Tokens

- **Border Radius:**
  - Buttons: `9999px` (Pill style)
  - Main Container Window: `24px`
- **Shadows & Elevation:**
  - Drop Shadow untuk objek 3D: `0px 20px 40px rgba(0, 0, 0, 0.6)`
  - Inner Glow untuk Spheres: Soft top-left radial highlight.
- **Transitions / Micro-interactions:**
  - Hover state tombol primary: Lightening background opacity (+10%).
  - Hover state tombol secondary: Border highlight `#FFFFFF` (Opacity 40%).