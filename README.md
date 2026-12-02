# Sahamin

**Saham, dipahamin.**

Sahamin adalah aplikasi pendamping bagi investor saham pemula di Indonesia. Pengguna dapat memeriksa kebenaran informasi saham yang beredar di grup chat dan media sosial sebelum mengambil keputusan. Sahamin tidak memberikan sinyal beli atau jual dan bukan broker.

Prototipe dapat dibuka di https://sahamin.vercel.app

## Fitur

- **Cek Klaim**: kirim screenshot, tautan, atau teks pesan. Setiap klaim diberi satu dari empat label (Terkonfirmasi resmi, Diberitakan media kredibel, Belum ada di sumber resmi, Tanda bahaya) beserta alasan dan sumbernya.
- **Radar Gorengan**: skor 0 sampai 100 untuk saham yang ramai dibicarakan tanpa dasar resmi.
- **Mode Tenang**: membantu membaca konteks saat pasar turun sebelum memutuskan menjual.
- **Belajar 3 Menit**: pelajaran singkat, kuis, dan simulasi dengan uang virtual.
- **Pantauan**: daftar saham yang dipantau, berita resmi terbaru, dan pengaturan peringatan.
- **Paket Gratis dan Plus**.

## Struktur

```
app/
  index.html              antarmuka aplikasi (HTML, CSS, dan JavaScript dalam satu berkas)
  manifest.webmanifest    manifest PWA
  sw.js                   service worker (aplikasi tetap bisa dibuka tanpa internet)
  icons/                  ikon aplikasi
  assets/
    fonts/                Plus Jakarta Sans dan IBM Plex Mono (disimpan lokal)
    vendor/lucide.min.js  ikon Lucide
    img/                  gambar contoh yang dipakai di layar aplikasi
vercel.json               pengaturan penerbitan di Vercel
```

## Menjalankan

Aplikasi ini statis dan tidak membutuhkan proses build. Jalankan server lokal dari folder `app`:

```bash
cd app
python -m http.server 8000
```

Lalu buka http://localhost:8000. Service worker hanya aktif lewat `localhost` atau HTTPS.

## Penerbitan

Impor repositori ini ke Vercel. Pengaturan pada `vercel.json` sudah mengarahkan `outputDirectory` ke folder `app`.

## Catatan

Ini adalah prototipe. Nama emiten, akun, pesan, dan dokumen yang tampil di layar adalah contoh fiktif.

## Pembuat

Tim Sahamin, mata kuliah Venture Creation (ENPR6312), BINUS University.

- Ivan William Lianata
- Kang Nicholas Darren Nugroho
- Neilson Christopher
- Yosua Nathanael

## Lisensi pihak ketiga

- Ikon: [Lucide](https://lucide.dev) (lisensi ISC)
- Huruf: Plus Jakarta Sans dan IBM Plex Mono (SIL Open Font License)
