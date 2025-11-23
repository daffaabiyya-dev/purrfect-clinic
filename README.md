# PawPaw Clinic - Sistem Data Hewan

Aplikasi web untuk pengisian data hewan di klinik hewan dengan antarmuka multi-step form yang user-friendly.

## Fitur Utama

### 1. **Multi-Step Form (3 Langkah)**
Form yang dibagi menjadi 3 langkah untuk mengurangi beban kognitif pengguna:
- **Step 1: Data Pemilik** - Informasi pemilik hewan
- **Step 2: Data Hewan** - Informasi hewan dan riwayat vaksinasi
- **Step 3: Informasi Kunjungan** - Detail kunjungan ke klinik

### 2. **Penyimpanan Data Otomatis**
- Data otomatis tersimpan saat user mengetik/mengubah input
- Data tidak hilang saat navigasi mundur/maju antar step
- Semua data disimpan ke localStorage saat form di-submit

### 3. **Navigasi Fleksibel**
- Tombol "Selanjutnya" untuk lanjut ke step berikutnya
- Tombol "Sebelumnya" untuk kembali ke step sebelumnya
- Validasi per-step sebelum lanjut ke step berikutnya
- Semua data tetap tersimpan saat navigasi

### 4. **Progress Indicator**
- Visual indicator menunjukkan step mana yang sedang aktif
- Menunjukkan step yang sudah selesai (hijau) vs aktif (teal)

### 5. **Data Display**
- Halaman terpisah untuk melihat semua data yang sudah tersimpan
- Data ditampilkan dalam 3 tabel terpisah:
  - Tabel Data Pemilik
  - Tabel Data Hewan
  - Tabel Informasi Kunjungan

## Struktur Form

### Step 1: DATA PEMILIK (5 field)
1. Nama Pemilik (text)
2. No HP (tel)
3. Alamat (text)
4. Email (email)
5. Klien (radio: Baru/Lama)

### Step 2: DATA HEWAN (9 field)
1. Nama Hewan (text)
2. Jenis Hewan/Spesies (text)
3. Ras (text)
4. Jenis Kelamin (radio: Jantan/Betina)
5. Status Reproduksi (radio: Utuh/Steril/Tidak diketahui)
6. Umur (bulan) (text)
7. Warna/Ciri Khusus (text)
8. Berat Badan (kg) (text)
9. Riwayat Vaksinasi (radio: Ya/Tidak/Tidak tahu)

### Step 3: INFORMASI KUNJUNGAN (5 field)
1. Tanggal Kunjungan (date)
2. Jam Kedatangan (time)
3. Nomor Antrian (text)
4. Dokter Penanggung Jawab (text)
5. Kamar/Ruang Konsultasi (text)

**Total: 19 field input**

## Teknologi

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: LocalStorage API (client-side)
- **Browser APIs**: FormData, classList, DOM manipulation

## Cara Menggunakan

1. Buka `index.html` di browser
2. Isi data Step 1 (Data Pemilik)
3. Klik "Selanjutnya" untuk lanjut ke Step 2
4. Isi data Step 2 (Data Hewan)
5. Klik "Selanjutnya" untuk lanjut ke Step 3
6. Isi data Step 3 (Informasi Kunjungan)
7. Klik "Simpan Data" untuk menyimpan data ke localStorage
8. Klik "Lihat Data" di header untuk melihat semua data yang sudah tersimpan
9. Untuk kembali ke form, klik "Kembali" di halaman data

## Fitur Keamanan & UX

- ✅ Validasi input wajib per-step sebelum navigasi
- ✅ Auto-save data saat user mengetik
- ✅ Data persisten di localStorage
- ✅ Responsif untuk mobile & desktop
- ✅ Notifikasi visual untuk user feedback
- ✅ Smooth scrolling antar step

## File Structure

```
web/
├── index.html      # File HTML utama (form + data page)
├── style.css       # Styling untuk form dan layout
├── script.js       # Logic JavaScript untuk navigasi form
├── svg_pawpaw.svg  # Logo PawPaw Clinic
└── README.md       # Dokumentasi ini
```

## Catatan Teknis

- Form menggunakan `tempFormData` object untuk menyimpan data saat navigasi
- Data final disimpan ke `allData` object dan kemudian ke localStorage
- Setiap field yang di-isi otomatis tersimpan di memory saat user mengetik
- Tidak ada backend/database - semua data disimpan di client-side saja
# purrfect-clinic
