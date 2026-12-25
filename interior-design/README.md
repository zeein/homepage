# zeein Inc. — Interior Design (`zeein.net/interior-design`)

Static HTML/CSS/JS backup & redesign dari halaman WordPress/Elementor lama **zeein.net/interior-design**, siap di-upload ke **GitHub Pages**.

## Struktur File

```text
interior-design/
├── index.html          # Halaman utama (SEO & Open Graph siap)
├── style.css           # Stylesheet dark studio responsif (tanpa framework berat)
├── script.js           # Navbar mobile, 3D showcase switcher, lightbox & animasi scroll
├── README.md           # Panduan upload ini
└── assets/
    ├── zeein-logo.png
    ├── render-obsbot-gaming.webp
    ├── render-loft-studio.webp
    ├── render-warm-office.webp
    └── render-cozy-lounge.webp
```

## Cara Upload ke GitHub Pages

1. **Jika repo utama `zeein.net` sudah ada (custom domain `zeein.net`)**:
   - Upload seluruh folder `interior-design/` ini ke root repository `zeein.net`.
   - Otomatis bisa diakses di `https://zeein.net/interior-design/`.
2. **Jika ingin pakai repository terpisah**:
   - Buat repository baru di GitHub (misal `interior-design`).
   - Upload isi folder ini (`index.html`, `style.css`, `script.js`, dan folder `assets/`) langsung ke root repository tersebut.
   - Aktifkan **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

Semua path aset menggunakan relative path (`./assets/...`), sehingga aman di sub-path maupun root domain.

## Menambahkan Video Walkthrough (Opsional)

File video walkthrough (`room-walkthrough-animation-iso93-2_...mp4`) tidak ikut tersimpan di dalam zip Wayback Machine. Jika kamu masih menyimpan file video aslinya:

1. Taruh file videonya di `assets/walkthrough.mp4`.
2. Buka `index.html`, cari komentar `OPTIONAL WALKTHROUGH VIDEO`, lalu hapus tanda komentar HTML di sekeliling tag `<video>...</video>`.

## Link Eksternal yang Dipertahankan

- **Form Pemesanan / Diskusi**: Google Form asli zeein Inc.
- **Portofolio Instagram**: `https://www.instagram.com/zeein.3d/`
