# Kajian Ustadz H. Said Ali

Website channel ceramah: video, jadwal kajian, majelis ta'lim, profil, galeri, dan pengumuman.

## Memasang di GitHub
1. Buat repositori baru (Public).
2. Unggah SEMUA file ini sejajar di halaman depan repositori, tanpa folder.
3. Settings > Pages: pilih branch `main` dan `/(root)`, lalu Save.

## Membuat kunci akses (sekali saja)
1. Buka https://github.com/settings/personal-access-tokens/new
2. Repository access: Only select repositories, pilih repositori situs ini.
3. Permissions: tambahkan Contents, ubah ke Read and write.
4. Generate token, lalu salin. Jangan menyimpan kunci di repositori atau membagikannya.

## Mengunggah ceramah
1. Buka situs, klik Unggah ceramah, lalu tempel kunci akses.
2. Pilih video MP4/WebM (maksimal 40 MB per berkas) atau tempel tautan YouTube.
3. Isi judul dan tanggal, lalu Simpan. Biasanya tampil dalam 1-2 menit.

## Mengisi jadwal, majelis, profil, galeri, dan pengumuman
Buka menunya, klik tombol Tambah atau Isi profil. Pengumuman dibuat dari menu Kelola.
Semua isian dan nomor WhatsApp bersifat publik.

## Berkas yang dibuat otomatis
- `data.json`: semua isi situs. Jangan dihapus.
- `ceramah-...mp4` dan `sampul-...jpg`: video, sampul, dan foto.

## Daftar file
- `index.html`: halaman pembuka (sama dengan Ceramah)
- `ceramah.html`, `jadwal.html`, `majelis.html`, `profil.html`, `galeri.html`, `kelola.html`: satu file untuk tiap menu
- `style.css`: tampilan
- `app.js`: cara kerja semua tombol dan formulir
- `foto.jpg`: foto Ustadz
