# Implementation Plan: Personal Website

## Overview

Implementasi website personal modern minimalis menggunakan HTML, CSS, dan Vanilla JavaScript murni. Arsitektur multi-page dengan tiga file HTML terpisah yang berbagi satu stylesheet dan satu file JavaScript. Setiap halaman memiliki navigasi konsisten, scroll animations berbasis Intersection Observer API, dan hover effects pada elemen interaktif.

---

## Tasks

- [x] 1. Setup struktur proyek dan file dasar
  - Buat direktori `css/` dan `js/`
  - Buat file `css/style.css` dengan CSS custom properties (design tokens): warna, tipografi, spacing, dan animasi
  - Buat file `js/main.js` dengan fungsi `initScrollAnimations()` dan `initMobileNav()`
  - Definisikan CSS class `.animate-on-scroll` (initial state: opacity 0, translateY 24px) dan `.animate-on-scroll.visible` (visible state)
  - _Requirements: 5.1, 5.2, 5.3, 6.1, 6.2, 6.3_

- [x] 2. Implementasi Navigation Bar
  - [x] 2.1 Buat komponen navbar HTML yang konsisten (brand, hamburger toggle, nav-links)
    - Sertakan `aria-label` dan `aria-expanded` pada tombol hamburger untuk aksesibilitas
    - Tambahkan class `active` secara langsung di HTML pada tautan halaman yang sesuai
    - _Requirements: 1.1, 1.2, 1.4_

  - [x] 2.2 Implementasi CSS navbar
    - Tulis CSS untuk navbar: layout horizontal desktop, hover effect underline animasi pada `.nav-link::after`
    - Tulis CSS mobile (< 768px): sembunyikan `.nav-links` secara default, tampilkan hamburger toggle, tampilkan `.nav-links.open` sebagai flex column
    - _Requirements: 1.3, 1.5, 6.4, 6.5_

  - [x] 2.3 Implementasi `initMobileNav()` di `js/main.js`
    - Toggle class `open` pada `.nav-links` saat tombol hamburger diklik
    - Update `aria-expanded` sesuai state
    - Lakukan null-check sebelum menambahkan event listener
    - _Requirements: 1.3, 6.5_

  - [ ]* 2.4 Tulis unit test untuk `initMobileNav()`
    - Test: toggle class `open` saat tombol diklik
    - Test: null-check tidak melempar error jika elemen tidak ditemukan
    - _Requirements: 1.3_

- [x] 3. Implementasi halaman About Me (`index.html`)
  - [x] 3.1 Buat `index.html` dengan struktur lengkap
    - Sertakan `<nav>` dengan active state pada tautan "About Me"
    - Buat section Hero: foto profil (`.profile-photo`), nama, tagline — semua dengan class `animate-on-scroll`
    - Buat section About: deskripsi 2–3 paragraf dengan class `animate-on-scroll`
    - Buat section Skills: daftar keahlian sebagai `.skill-tag` dengan class `animate-on-scroll`
    - Link ke `css/style.css` dan `js/main.js`
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [x] 3.2 Tulis CSS untuk halaman About Me
    - Style untuk `.hero`, `.profile-photo` (fallback background-color jika gambar gagal muat), `.hero-name`, `.hero-tagline`
    - Style untuk `.about` section
    - Style untuk `.skills-list` dan `.skill-tag` (badge/tag appearance)
    - _Requirements: 2.1, 2.2, 2.4, 6.1, 6.2, 6.3_

- [x] 4. Implementasi halaman My Projects (`projects.html`)
  - [x] 4.1 Buat `projects.html` dengan struktur lengkap
    - Sertakan `<nav>` dengan active state pada tautan "My Projects"
    - Buat page header dengan class `animate-on-scroll`
    - Buat `.projects-grid` berisi minimal satu `<article class="card animate-on-scroll">` dengan judul, deskripsi, dan tautan eksternal (`target="_blank" rel="noopener noreferrer"`)
    - Link ke `css/style.css` dan `js/main.js`
    - _Requirements: 3.1, 3.4_

  - [x] 4.2 Tulis CSS untuk halaman My Projects
    - Style untuk `.projects-grid`: mobile-first 1 kolom, 2 kolom pada ≥ 600px, 3 kolom pada ≥ 1024px
    - Style untuk `.card`: hover effect `translateY(-4px) scale(1.02)` dan box-shadow
    - _Requirements: 3.2, 3.3, 6.4_

  - [ ]* 4.3 Tulis property test untuk Project Card (Property 7)
    - **Property 7: Project Card Contains Required Fields**
    - Verifikasi setiap `.card` memiliki `.card-title` non-kosong, `.card-description` non-kosong, dan `.card-link` dengan `href` valid
    - **Validates: Requirements 3.1, 3.4**

- [x] 5. Implementasi halaman Contact Us (`contact.html`)
  - [x] 5.1 Buat `contact.html` dengan struktur lengkap
    - Sertakan `<nav>` dengan active state pada tautan "Contact Us"
    - Buat page header dan tagline dengan class `animate-on-scroll`
    - Buat `.contact-links` berisi: tautan `mailto:` untuk email, minimal dua tautan media sosial (LinkedIn, GitHub) — semua dengan class `animate-on-scroll`
    - Pastikan tidak ada elemen `<form>` atau `<input>` di halaman ini
    - Semua tautan eksternal menggunakan `target="_blank" rel="noopener noreferrer"`
    - Link ke `css/style.css` dan `js/main.js`
    - _Requirements: 4.1, 4.2, 4.5_

  - [x] 5.2 Tulis CSS untuk halaman Contact Us
    - Style untuk `.contact-section`, `.contact-links`, `.contact-item`
    - Hover effect pada `.contact-item`: perubahan warna ke `--color-accent` dan `translateX(4px)`
    - _Requirements: 4.3, 4.4, 6.3_

  - [ ]* 5.3 Tulis property test untuk Contact Page (Property 6 & 8)
    - **Property 6: Contact Page Has No Form Elements**
    - Verifikasi `contact.html` tidak mengandung elemen `<form>` atau `<input>`
    - **Validates: Requirements 4.5**
    - **Property 8: Email Link Uses mailto: Protocol**
    - Verifikasi semua tautan email di halaman Contact memiliki `href` yang diawali `mailto:`
    - **Validates: Requirements 4.1**

- [x] 6. Implementasi Scroll Animation System
  - [x] 6.1 Implementasi `initScrollAnimations()` di `js/main.js`
    - Gunakan Intersection Observer API dengan threshold 0.15
    - Tambahkan class `visible` pada elemen saat `isIntersecting = true`
    - Panggil `observer.unobserve()` setelah animasi dijalankan (animasi hanya sekali)
    - Implementasi fallback: jika `IntersectionObserver` tidak tersedia, langsung tambahkan class `visible` ke semua elemen
    - Panggil `initScrollAnimations()` dan `initMobileNav()` saat DOM siap
    - _Requirements: 5.1, 5.2, 5.4_

  - [ ]* 6.2 Tulis property test untuk Scroll Animation (Property 1 & 2)
    - **Property 1: Scroll Animation Class Addition**
    - Verifikasi bahwa elemen dengan `animate-on-scroll` mendapat class `visible` saat `isIntersecting = true`
    - **Validates: Requirements 2.3, 3.3, 4.4, 5.2**
    - **Property 2: IntersectionObserver Fallback Visibility**
    - Verifikasi bahwa semua elemen `animate-on-scroll` langsung mendapat class `visible` saat `IntersectionObserver` tidak tersedia
    - **Validates: Requirements 5.4**

  - [ ]* 6.3 Tulis property test untuk CSS Animation (Property 3)
    - **Property 3: Animation Transition Duration Range**
    - Verifikasi nilai `--transition-duration` berada dalam rentang 300ms–800ms
    - **Validates: Requirements 5.3**

- [x] 7. Checkpoint — Pastikan semua halaman berfungsi
  - Pastikan semua tests pass, tanyakan kepada user jika ada pertanyaan.

- [x] 8. Validasi desain dan aksesibilitas
  - [x] 8.1 Verifikasi CSS design tokens
    - Pastikan `:root` hanya mendefinisikan maksimal tiga warna utama (`--color-primary`, `--color-accent`, `--color-bg`)
    - Pastikan `--font-size-base` bernilai 16px dan semua body text menggunakan ukuran ≥ 16px
    - Pastikan whitespace antar elemen menggunakan spacing variables (`--space-sm` hingga `--space-xl`)
    - _Requirements: 6.1, 6.2, 6.3_

  - [ ]* 8.2 Tulis property test untuk Design Tokens (Property 4 & 5)
    - **Property 4: Primary Color Count Constraint**
    - Verifikasi jumlah CSS custom properties warna utama di `:root` tidak lebih dari tiga
    - **Validates: Requirements 6.1**
    - **Property 5: Body Text Font Size Minimum**
    - Verifikasi `--font-size-base` bernilai ≥ 16px
    - **Validates: Requirements 6.2**

  - [x] 8.3 Verifikasi responsivitas
    - Pastikan layout berfungsi pada lebar 320px (mobile minimum) hingga 1440px (desktop)
    - Pastikan hamburger menu berfungsi pada layar < 768px
    - _Requirements: 6.4, 6.5_

- [x] 9. Final Checkpoint — Pastikan semua tests pass
  - Pastikan semua tests pass, tanyakan kepada user jika ada pertanyaan.

---

## Notes

- Task yang ditandai `*` bersifat opsional dan dapat dilewati untuk MVP yang lebih cepat
- Setiap task mereferensikan requirements spesifik untuk keterlacakan
- Checkpoint memastikan validasi inkremental di setiap tahap
- Property tests memvalidasi properti kebenaran universal dari design document
- Unit tests memvalidasi contoh spesifik dan edge cases
- Semua tautan eksternal harus menggunakan `rel="noopener noreferrer"` untuk keamanan

---

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "2.2"] },
    { "id": 2, "tasks": ["2.3", "3.1", "4.1", "5.1"] },
    { "id": 3, "tasks": ["2.4", "3.2", "4.2", "5.2", "6.1"] },
    { "id": 4, "tasks": ["4.3", "5.3", "6.2", "6.3", "8.1"] },
    { "id": 5, "tasks": ["8.2", "8.3"] }
  ]
}
```
