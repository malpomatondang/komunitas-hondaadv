# Honda ADV Indonesia (HAI)

Pratinjau situs HAI. HTML, CSS, dan JavaScript biasa, tanpa proses build. Buka `index.html`, atau jalankan `php -S localhost:8000`.

| Berkas | Isi |
|---|---|
| `js/data.js` | Isi awal: regional, chapter, pengurus, berita, agenda, sejarah |
| `js/peta.js` | Peta provinsi (Natural Earth, domain publik) |
| `js/store.js` | Penyimpanan data (sekarang `localStorage`) |
| `js/pages.js` | Halaman publik |
| `js/admin.js` | Panel admin |
| `js/art.js` | Ilustrasi SVG |
| `js/app.js` | Navigasi, tombol, formulir |

## Sebelum tayang
- Pindahkan `js/store.js` ke Laravel dan database. Panel admin di sini belum memakai kata sandi.
- Jangan simpan daftar anggota asli di repo ini.

