# Requirements Document

## Introduction

Website personal dengan desain modern minimalis yang terdiri dari tiga halaman terpisah: About Me, My Projects, dan Contact Us. Website dibangun menggunakan HTML, CSS, dan Vanilla JavaScript tanpa framework tambahan. Setiap halaman memiliki navigasi konsisten, animasi scroll (fade-in, slide-in), serta hover effects pada elemen interaktif seperti card, tombol, dan navigasi. Halaman Contact Us menampilkan informasi kontak langsung berupa email dan tautan media sosial tanpa form.

## Glossary

- **Website**: Kumpulan halaman HTML yang saling terhubung melalui navigasi.
- **Navigation Bar**: Komponen navigasi yang tampil di setiap halaman dan menghubungkan antar halaman.
- **About Me Page**: Halaman yang menampilkan informasi pribadi, foto, dan deskripsi singkat pemilik website.
- **Projects Page**: Halaman yang menampilkan daftar proyek dalam bentuk card.
- **Contact Page**: Halaman yang menampilkan informasi kontak langsung berupa email dan tautan media sosial.
- **Project Card**: Elemen UI berbentuk kartu yang menampilkan informasi ringkas sebuah proyek.
- **Scroll Animation**: Animasi yang dipicu ketika elemen memasuki viewport saat pengguna melakukan scroll.
- **Hover Effect**: Perubahan visual pada elemen ketika kursor diarahkan ke atasnya.
- **Viewport**: Area tampilan browser yang terlihat oleh pengguna.
- **Intersection Observer**: Web API JavaScript yang digunakan untuk mendeteksi elemen yang memasuki atau meninggalkan viewport.

---

## Requirements

### Requirement 1: Struktur Multi-Page dan Navigasi

**User Story:** As a visitor, I want to navigate between pages easily, so that I can find the information I need without confusion.

#### Acceptance Criteria

1. THE Website SHALL terdiri dari tiga file HTML terpisah: `index.html` (About Me), `projects.html` (My Projects), dan `contact.html` (Contact Us).
2. THE Navigation Bar SHALL tampil secara konsisten di bagian atas setiap halaman.
3. WHEN pengguna mengklik tautan navigasi, THE Navigation Bar SHALL mengarahkan pengguna ke halaman yang sesuai tanpa memuat ulang seluruh browser tab.
4. WHILE pengguna berada di halaman aktif, THE Navigation Bar SHALL menampilkan tautan halaman tersebut dalam keadaan aktif (active state) yang secara visual berbeda dari tautan lainnya.
5. WHEN pengguna mengarahkan kursor ke tautan navigasi, THE Navigation Bar SHALL menampilkan hover effect berupa perubahan warna atau garis bawah.

---

### Requirement 2: Halaman About Me

**User Story:** As a visitor, I want to learn about the website owner, so that I can understand their background and skills.

#### Acceptance Criteria

1. THE About Me Page SHALL menampilkan foto profil, nama lengkap, dan deskripsi singkat tentang pemilik website.
2. THE About Me Page SHALL menampilkan daftar keahlian (skills) atau informasi latar belakang pemilik.
3. WHEN elemen pada About Me Page memasuki Viewport saat scroll, THE About Me Page SHALL menampilkan Scroll Animation berupa efek fade-in atau slide-in pada elemen tersebut.
4. THE About Me Page SHALL menggunakan palet warna minimalis dengan tipografi yang bersih dan mudah dibaca.

---

### Requirement 3: Halaman My Projects

**User Story:** As a visitor, I want to see the owner's projects, so that I can evaluate their work and experience.

#### Acceptance Criteria

1. THE Projects Page SHALL menampilkan daftar proyek dalam bentuk Project Card yang masing-masing memuat judul proyek, deskripsi singkat, dan tautan ke proyek atau repositori.
2. WHEN pengguna mengarahkan kursor ke Project Card, THE Projects Page SHALL menampilkan hover effect berupa perubahan bayangan (shadow), skala (scale), atau warna latar belakang pada card tersebut.
3. WHEN Project Card memasuki Viewport saat scroll, THE Projects Page SHALL menampilkan Scroll Animation berupa efek fade-in atau slide-in pada setiap card.
4. THE Projects Page SHALL menampilkan minimal satu Project Card sebagai contoh konten.

---

### Requirement 4: Halaman Contact Us

**User Story:** As a visitor, I want to find the owner's contact information, so that I can reach out to them directly.

#### Acceptance Criteria

1. THE Contact Page SHALL menampilkan alamat email pemilik website sebagai tautan `mailto:` yang dapat diklik.
2. THE Contact Page SHALL menampilkan tautan ke minimal dua platform media sosial (contoh: LinkedIn, GitHub, Instagram).
3. WHEN pengguna mengarahkan kursor ke tautan kontak atau ikon media sosial, THE Contact Page SHALL menampilkan hover effect berupa perubahan warna atau animasi pada elemen tersebut.
4. WHEN elemen pada Contact Page memasuki Viewport saat scroll, THE Contact Page SHALL menampilkan Scroll Animation berupa efek fade-in pada elemen tersebut.
5. THE Contact Page SHALL menampilkan informasi kontak tanpa form input apapun.

---

### Requirement 5: Scroll Animations

**User Story:** As a visitor, I want the website to feel dynamic and engaging, so that browsing feels pleasant and modern.

#### Acceptance Criteria

1. THE Website SHALL menggunakan Intersection Observer API untuk mendeteksi elemen yang memasuki Viewport.
2. WHEN elemen yang ditandai untuk animasi memasuki Viewport, THE Website SHALL menambahkan CSS class yang memicu transisi fade-in atau slide-in pada elemen tersebut.
3. THE Website SHALL mendefinisikan durasi transisi animasi antara 300ms hingga 800ms untuk menjaga kesan responsif dan tidak lambat.
4. IF browser pengguna tidak mendukung Intersection Observer API, THEN THE Website SHALL menampilkan semua elemen dalam keadaan terlihat penuh tanpa animasi sebagai fallback.

---

### Requirement 6: Desain Modern Minimalis

**User Story:** As a visitor, I want the website to look clean and professional, so that I have a good impression of the owner.

#### Acceptance Criteria

1. THE Website SHALL menggunakan palet warna yang terdiri dari maksimal tiga warna utama untuk menjaga konsistensi visual minimalis.
2. THE Website SHALL menggunakan font yang bersih dan mudah dibaca dengan ukuran body text minimal 16px.
3. THE Website SHALL menerapkan whitespace yang cukup antar elemen sehingga konten tidak terasa padat.
4. THE Website SHALL bersifat responsif dan dapat ditampilkan dengan baik pada lebar layar minimal 320px hingga 1440px.
5. WHEN pengguna mengakses Website pada perangkat mobile, THE Navigation Bar SHALL menyesuaikan tampilan agar tetap dapat digunakan (misalnya hamburger menu atau layout vertikal).
