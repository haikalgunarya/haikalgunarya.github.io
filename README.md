# haikalgunarya.github.io

Personal academic website of Muhammad Haikal Gunarya — https://haikalgunarya.github.io

Situs HTML/CSS biasa, tanpa proses build. Setiap perubahan yang di-commit akan tayang dalam ±1–2 menit
(cek tab **Actions**; tekan **Ctrl+Shift+R** di browser agar tidak memakai cache).

---

## Struktur file

| File | Isi |
|---|---|
| `index.html` | Home: profil, About, Research Interests, Skills, Latest News |
| `research.html` | Publications, Conference Presentations, Projects |
| `experience.html` | Education, Experience, Awards, Memberships |
| `news.html` | Arsip berita (isinya otomatis dari `js/news.js`) |
| `js/news.js` | **Daftar berita** — satu-satunya tempat mengedit berita |
| `css/style.css` | Warna, font, tata letak, tema terang/gelap |
| `js/theme.js` | Tombol tema terang/gelap (tidak perlu diedit) |
| `assets/` | Foto, CV, gambar latar |

## Cara mengedit lewat web GitHub

1. Buka repo → klik file yang ingin diubah → klik ikon **pensil (✏️)**.
2. Ubah teksnya → klik **Commit changes**.
3. Untuk mengganti/menambah gambar atau PDF: buka folder `assets` → **Add file → Upload files**.
   Kalau nama file sama, file lama otomatis tertimpa.

Tips: cari bagian yang mau diubah dengan **Ctrl+F** di editor GitHub. Teks di antara `<!--` dan `-->` adalah komentar (tidak tampil di situs). Komentar `TODO` menandai bagian yang perlu diisi.

## Tugas umum

### Foto profil
Upload foto persegi (≥ 500×500 px) ke `assets/` dengan nama **`profile.jpg`**. Inisial "HG" akan otomatis diganti foto.

### CV
Upload PDF baru ke `assets/` dengan nama **`cv.pdf`** (menimpa yang lama).

### Berita
Edit `js/news.js`. Salin blok berikut ke **paling atas** daftar (berita terbaru di atas), jangan lupa koma:
```js
  {
    date: "Jan 2027",
    text: "Isi berita. Link: <a href=\"https://...\" target=\"_blank\">teks link</a>."
  },
```
Tiga berita teratas otomatis tampil di Home.

### Publikasi / presentasi
Di `research.html`, salin satu blok `<li class="pub"> ... </li>` lalu ubah isinya. Template ada di komentar di atas bagian Publications.
- Nama Anda ditebalkan dengan `<strong>Gunarya, M. H.</strong>`
- Label status: `<span class="status">Under revision</span>` (kuning) atau `<span class="status done">Published</span>` (teal)
- Tombol link: `<div class="links"><a href="https://doi.org/..." target="_blank">DOI</a></div>`

### Pendidikan / pengalaman / penghargaan
Di `experience.html`, salin satu blok `<li> ... </li>` dalam bagian yang sesuai, lalu ubah tanggal (`class="when"`), judul (`<h3>`), dan detailnya.

### Research interest / skill
Di `index.html`: salin satu `<div class="card"> ... </div>` untuk interest baru, atau satu `<span class="chip">Nama</span>` untuk skill baru.

### Menambah gambar di dalam halaman
Upload gambar ke `assets/`, lalu tulis di HTML:
```html
<img src="assets/nama-gambar.jpg" alt="Deskripsi singkat gambar">
```

### Warna dan latar
Di `css/style.css`, bagian paling atas:
- `:root { ... }` = warna tema terang; `[data-theme="dark"] { ... }` = warna tema gelap.
- `--accent` = warna utama (link, tombol).
- `--bg-img-opacity` = kepudaran peta latar Home (0 = tak terlihat, 1 = penuh). Default 0.12 (terang) dan 0.09 (gelap).
- Ganti gambar latar: upload gambar baru ke `assets/` dengan nama `bg-japan.jpg`.

### Alamat email / link profil
Di `index.html`, bagian `<ul class="contact-links">`. Untuk ORCID: ganti `0000-0000-0000-0000` dengan ORCID iD Anda dan hapus `class="placeholder"`.

### Tanggal "Last updated"
Ada di footer tiap file HTML — ubah saat melakukan pembaruan besar.

## Mengedit di komputer (opsional)
```bash
git clone https://github.com/haikalgunarya/haikalgunarya.github.io.git
cd haikalgunarya.github.io
# edit file, lalu buka index.html di browser untuk pratinjau
git add -A && git commit -m "Update" && git push
```
