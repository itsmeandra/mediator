# nama jasa

Landing page statis berbahasa Indonesia untuk jasa mediasi jual beli. Proyek ini memakai Astro, DM Sans, dan ikon Lucide. Semua gambar dan font dimuat langsung dari situs. Gambar merupakan ilustrasi yang dibuat dengan AI.

## Menyiapkan kontak

Buka `src/config.ts` dan ubah tiga nilai di dalam `bisnis`.

- `nama` untuk nama usaha yang ditampilkan.
- `email` untuk alamat penerima konsultasi.
- `telepon` untuk nomor HP yang terdaftar di WhatsApp. Gunakan kode negara +62 dan hilangkan angka 0 di awal nomor lokal.

Tombol WhatsApp dan email langsung membuka draf pesan di aplikasi pilihan pengunjung. Tombol di rincian layanan menyertakan nama bidang yang dipilih. Jika Anda mengubah nomor atau email, jalankan kembali `npm run build` agar semua tautan memakai kontak terbaru.

## Gerakan

Galeri utama bergeser setiap 5,5 detik dan kembali ke gambar pertama. Atur waktu dalam milidetik melalui `interval` di `src/carousel.ts`. Pengunjung dapat menjeda, menggeser, atau mengganti gambar dengan tombol panah. Jika perangkat meminta pengurangan gerakan, galeri mulai dalam keadaan dijeda dan efek denyut WhatsApp dinonaktifkan.

## Menjalankan proyek

Gunakan Node.js 24 LTS dan npm. Jalankan perintah berikut di folder yang berisi `package.json`.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang muncul di terminal. Ubah rincian layanan, langkah mediasi, dan FAQ di `src/data.ts`. Tinjau isi layanan dan ketentuan biaya agar sesuai dengan praktik usaha Anda.

## Menyiapkan versi untuk hosting

```sh
npm run build
npm run preview
```

Periksa tombol WhatsApp, telepon, dan email dengan kontak asli sebelum menerbitkan situs. Unggah isi folder `dist/` ke direktori utama hosting statis. Buat ulang hasil build setelah mengubah data.
