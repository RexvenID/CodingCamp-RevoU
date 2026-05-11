/**
 * main.js — Global JavaScript untuk Personal Website
 * Digunakan bersama oleh index.html, projects.html, dan contact.html
 */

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

/**
 * Inisialisasi hamburger menu untuk navigasi mobile.
 * Men-toggle class 'open' pada .nav-links dan memperbarui aria-expanded
 * pada tombol toggle. Melakukan null-check sebelum menambahkan event listener.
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

/**
 * Inisialisasi semua fitur ketika DOM siap.
 */
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initMobileNav();
});
