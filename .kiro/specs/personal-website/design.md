# Design Document

## Overview

Website personal modern minimalis yang dibangun dengan HTML, CSS, dan Vanilla JavaScript murni. Arsitektur multi-page dengan tiga file HTML terpisah yang berbagi stylesheet dan script yang sama. Setiap halaman memiliki navigasi konsisten, scroll animations berbasis Intersection Observer API, dan hover effects pada elemen interaktif.

---

## Architecture

### File Structure

```
/
├── index.html          # About Me page
├── projects.html       # My Projects page
├── contact.html        # Contact Us page
├── css/
│   └── style.css       # Global stylesheet (shared across all pages)
└── js/
    └── main.js         # Global JavaScript (shared across all pages)
```

### Design Principles

- **No framework dependency** — hanya HTML, CSS, Vanilla JS
- **Shared assets** — satu file CSS dan satu file JS digunakan oleh semua halaman
- **Progressive enhancement** — website tetap berfungsi tanpa JavaScript (fallback)
- **Mobile-first** — CSS ditulis dengan pendekatan mobile-first menggunakan media queries

---

## Components

### 1. Navigation Bar

Komponen navigasi yang konsisten di setiap halaman.

**HTML Structure:**
```html
<nav class="navbar">
  <div class="nav-brand">YourName</div>
  <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <ul class="nav-links">
    <li><a href="index.html" class="nav-link">About Me</a></li>
    <li><a href="projects.html" class="nav-link">My Projects</a></li>
    <li><a href="contact.html" class="nav-link">Contact Us</a></li>
  </ul>
</nav>
```

**Active State:** Setiap halaman menambahkan class `active` pada tautan yang sesuai secara langsung di HTML (bukan via JS), sehingga active state tersedia bahkan tanpa JavaScript.

**Mobile Behavior:** Pada layar < 768px, nav-links disembunyikan secara default. Tombol hamburger (`.nav-toggle`) men-toggle class `open` pada `.nav-links` untuk menampilkan menu vertikal.

---

### 2. About Me Page (`index.html`)

**Sections:**
- **Hero Section** — foto profil, nama, tagline
- **About Section** — deskripsi singkat (2–3 paragraf)
- **Skills Section** — daftar keahlian dalam bentuk tag/badge

**HTML Structure (ringkas):**
```html
<section class="hero animate-on-scroll">
  <img src="assets/profile.jpg" alt="Profile Photo" class="profile-photo">
  <h1 class="hero-name">Your Name</h1>
  <p class="hero-tagline">Web Developer · Designer · Creator</p>
</section>

<section class="about animate-on-scroll">
  <h2>About Me</h2>
  <p>Deskripsi singkat tentang diri Anda...</p>
</section>

<section class="skills animate-on-scroll">
  <h2>Skills</h2>
  <ul class="skills-list">
    <li class="skill-tag">HTML</li>
    <li class="skill-tag">CSS</li>
    <li class="skill-tag">JavaScript</li>
  </ul>
</section>
```

---

### 3. My Projects Page (`projects.html`)

**Sections:**
- **Page Header** — judul halaman
- **Projects Grid** — grid responsif berisi project cards

**Project Card Structure:**
```html
<article class="card animate-on-scroll">
  <div class="card-body">
    <h3 class="card-title">Project Title</h3>
    <p class="card-description">Deskripsi singkat proyek...</p>
    <a href="https://github.com/..." class="card-link" target="_blank" rel="noopener">
      View Project →
    </a>
  </div>
</article>
```

**Grid Layout:**
- Mobile (< 600px): 1 kolom
- Tablet (600px–1024px): 2 kolom
- Desktop (> 1024px): 3 kolom

---

### 4. Contact Us Page (`contact.html`)

**Sections:**
- **Page Header** — judul dan tagline
- **Contact Info** — email dan tautan media sosial

**Contact Structure:**
```html
<section class="contact-section animate-on-scroll">
  <h2>Get In Touch</h2>
  <p>Tagline ajakan kontak...</p>

  <div class="contact-links">
    <a href="mailto:your@email.com" class="contact-item">
      <span class="contact-icon">✉</span>
      <span>your@email.com</span>
    </a>
    <a href="https://linkedin.com/in/yourprofile" class="contact-item" target="_blank" rel="noopener">
      <span class="contact-icon">in</span>
      <span>LinkedIn</span>
    </a>
    <a href="https://github.com/yourusername" class="contact-item" target="_blank" rel="noopener">
      <span class="contact-icon">GH</span>
      <span>GitHub</span>
    </a>
  </div>
</section>
```

**Constraint:** Tidak ada elemen `<form>` atau `<input>` di halaman ini.

---

## Interfaces

### CSS Custom Properties (Design Tokens)

```css
:root {
  /* Color Palette — maksimal 3 warna utama */
  --color-primary: #2D2D2D;    /* Warna utama: teks, heading */
  --color-accent:  #4F8EF7;    /* Warna aksen: link, highlight */
  --color-bg:      #FAFAFA;    /* Warna latar belakang */

  /* Typography */
  --font-family: 'Inter', 'Segoe UI', sans-serif;
  --font-size-base: 16px;      /* Minimum body text size */
  --font-size-lg:   1.25rem;
  --font-size-xl:   2rem;
  --font-size-2xl:  3rem;

  /* Spacing */
  --space-sm:  0.5rem;
  --space-md:  1rem;
  --space-lg:  2rem;
  --space-xl:  4rem;

  /* Animation */
  --transition-duration: 400ms;   /* Dalam range 300ms–800ms */
  --transition-easing: ease-out;
}
```

### JavaScript API — Scroll Animation System

```javascript
/**
 * Inisialisasi scroll animations menggunakan Intersection Observer.
 * Semua elemen dengan class 'animate-on-scroll' akan mendapat
 * class 'visible' ketika memasuki viewport.
 *
 * @param {string} selector - CSS selector untuk elemen yang dianimasikan
 * @param {number} threshold - Persentase elemen yang harus terlihat (0.0–1.0)
 */
function initScrollAnimations(selector = '.animate-on-scroll', threshold = 0.15) {
  // Fallback: jika IntersectionObserver tidak didukung,
  // langsung tampilkan semua elemen
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll(selector).forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animasi hanya sekali
      }
    });
  }, { threshold });

  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}
```

### JavaScript API — Mobile Navigation Toggle

```javascript
/**
 * Inisialisasi hamburger menu untuk navigasi mobile.
 */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen.toString());
  });
}
```

---

## Data Models

Website ini bersifat statis — tidak ada database atau state management. Data proyek dan kontak di-hardcode langsung di HTML.

### Project Card Data Shape

```javascript
// Representasi konseptual data sebuah project card
{
  title: string,        // Judul proyek
  description: string,  // Deskripsi singkat (1–2 kalimat)
  link: string,         // URL ke proyek atau repositori (https://)
}
```

### Contact Item Data Shape

```javascript
// Representasi konseptual data sebuah item kontak
{
  type: 'email' | 'social',
  label: string,   // Teks yang ditampilkan
  href: string,    // mailto: atau https://
  icon: string,    // Karakter/teks ikon
}
```

---

## CSS Animation System

### Initial State (sebelum masuk viewport)

```css
.animate-on-scroll {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity var(--transition-duration) var(--transition-easing),
    transform var(--transition-duration) var(--transition-easing);
}
```

### Visible State (setelah masuk viewport)

```css
.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Hover Effects

```css
/* Project Card */
.card {
  transition: transform 300ms ease, box-shadow 300ms ease;
}
.card:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

/* Navigation Links */
.nav-link {
  transition: color 200ms ease;
  position: relative;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 2px;
  background: var(--color-accent);
  transition: width 200ms ease;
}
.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

/* Contact Items */
.contact-item {
  transition: color 200ms ease, transform 200ms ease;
}
.contact-item:hover {
  color: var(--color-accent);
  transform: translateX(4px);
}
```

---

## Error Handling

### 1. IntersectionObserver Fallback

Jika browser tidak mendukung `IntersectionObserver` (browser lama), semua elemen dengan class `animate-on-scroll` langsung mendapat class `visible` sehingga konten tetap terlihat penuh.

```javascript
if (!('IntersectionObserver' in window)) {
  document.querySelectorAll('.animate-on-scroll')
    .forEach(el => el.classList.add('visible'));
  return;
}
```

### 2. Missing Profile Image

```css
.profile-photo {
  /* Fallback background jika gambar gagal dimuat */
  background-color: var(--color-accent);
  object-fit: cover;
}
```

### 3. Broken External Links

Semua tautan eksternal menggunakan `target="_blank"` dengan `rel="noopener noreferrer"` untuk keamanan dan mencegah tab-napping.

### 4. Mobile Nav Toggle — Element Not Found

Fungsi `initMobileNav()` melakukan null-check sebelum menambahkan event listener, sehingga tidak melempar error jika elemen tidak ditemukan.

---

## Responsive Design

| Breakpoint | Lebar Layar | Perilaku |
|---|---|---|
| Mobile | < 600px | 1 kolom, hamburger menu, font lebih kecil |
| Tablet | 600px – 1024px | 2 kolom projects grid, nav horizontal |
| Desktop | > 1024px | 3 kolom projects grid, nav horizontal penuh |

```css
/* Mobile-first base styles */
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}

@media (min-width: 600px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Mobile navigation */
@media (max-width: 767px) {
  .nav-links {
    display: none;
    flex-direction: column;
    width: 100%;
  }
  .nav-links.open {
    display: flex;
  }
  .nav-toggle {
    display: block;
  }
}
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Scroll Animation Class Addition

*For any* HTML element that has the `animate-on-scroll` class, when the Intersection Observer fires with `isIntersecting = true` for that element, the element SHALL have the `visible` class added to its class list.

**Validates: Requirements 2.3, 3.3, 4.4, 5.2**

---

### Property 2: IntersectionObserver Fallback Visibility

*For any* HTML element with the `animate-on-scroll` class, when `IntersectionObserver` is not available in the browser environment, the element SHALL have the `visible` class applied immediately without waiting for scroll events.

**Validates: Requirements 5.4**

---

### Property 3: Animation Transition Duration Range

*For any* CSS transition defined on an `animate-on-scroll` element, the transition duration SHALL be between 300ms and 800ms (inclusive).

**Validates: Requirements 5.3**

---

### Property 4: Primary Color Count Constraint

*For any* set of CSS custom properties defined as primary colors in the `:root` selector, the total count of distinct primary color values SHALL be at most three.

**Validates: Requirements 6.1**

---

### Property 5: Body Text Font Size Minimum

*For any* CSS rule targeting body-level text content, the `font-size` value SHALL be greater than or equal to 16px (or equivalent in rem/em units relative to a 16px root).

**Validates: Requirements 6.2**

---

### Property 6: Contact Page Has No Form Elements

*For any* rendering of the Contact Us page (`contact.html`), the page SHALL contain zero `<form>` elements and zero `<input>` elements.

**Validates: Requirements 4.5**

---

### Property 7: Project Card Contains Required Fields

*For any* project card rendered on the Projects page, the card SHALL contain a non-empty title, a non-empty description, and a non-empty link with a valid `href` attribute.

**Validates: Requirements 3.1, 3.4**

---

### Property 8: Email Link Uses mailto: Protocol

*For any* email contact link rendered on the Contact page, the `href` attribute SHALL begin with the `mailto:` scheme.

**Validates: Requirements 4.1**
