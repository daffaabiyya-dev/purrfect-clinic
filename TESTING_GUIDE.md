# Panduan Testing Form Data Hewan - PawPaw Clinic

## 🐾 Perbaikan yang telah dilakukan:

1. **Restore Step Data di nextStep()** - Data sekarang di-restore dengan benar saat pindah ke step berikutnya
2. **Restore Step Data di goToStep()** - Data di-restore saat mengklik circle step (forward navigation)
3. **Debug Logging** - Tambahan console.log di submit handler untuk tracking data flow
4. **Data Display Load** - Data table sekarang di-load otomatis saat halaman pertama kali dibuka

---

## 📋 Cara Testing Form

### **LANGKAH 1: Isi Form Step-by-Step**

#### Step 1 - Data Pemilik:
- [ ] Nama Pemilik: `Budi Santoso` (contoh)
- [ ] No HP: `0812345678` 
- [ ] Alamat: `Jl. Merdeka No. 123, Jakarta`
- [ ] Email: `budi@email.com`
- [ ] Status Klien: Pilih `Klien Baru` atau `Klien Lama`
- [ ] Klik tombol **"Selanjutnya →"**

#### Step 2 - Data Hewan:
- [ ] Nama Hewan: `Fluffy`
- [ ] Jenis Hewan: `Kucing`
- [ ] Ras: `Persia`
- [ ] Jenis Kelamin: Pilih `Jantan` atau `Betina`
- [ ] Status Reproduksi: Pilih salah satu
- [ ] Umur: `24` (dalam bulan)
- [ ] Warna/Ciri Khusus: `Orange tabby`
- [ ] Berat Badan: `4.5` (dalam kg)
- [ ] Riwayat Vaksinasi: Pilih salah satu
- [ ] Klik tombol **"Selanjutnya →"**

#### Step 3 - Informasi Kunjungan:
- [ ] Tanggal Kunjungan: Pilih tanggal
- [ ] Jam Kedatangan: Masukkan jam (contoh: `14:30`)
- [ ] Nomor Antrian: `5`
- [ ] Dokter Penanggung Jawab: `Dr. Andi`
- [ ] Kamar/Ruang Konsultasi: `Ruang A`
- [ ] Alasan Kunjungan: Pilih **minimal 1 checkbox** (contoh: `Vaksinasi`, `Check-up`)
  - Jika pilih "Lainnya", isi text field dengan alasan custom
- [ ] Klik tombol **"Selanjutnya →"**

#### Step 4 - Informasi Administrasi:
- [ ] Estimasi Biaya: `Rp 250.000` (opsional - boleh kosong)
- [ ] Diagnosa Klinis: `Kucing sehat, perlu vaksinasi rutin`
- [ ] Obat/Tindakan: `Vaksin FVRCP + pemeriksaan rutin`
- [ ] Riwayat Kunjungan: `Kunjungan pertama` (opsional)
- [ ] **Sekarang tombol "Selanjutnya" hilang dan "Simpan Data" muncul**
- [ ] Klik tombol **"Simpan Data"**

---

## ✅ Yang Seharusnya Terjadi

### Saat Klik "Simpan Data":

1. **Notifikasi sukses muncul**
   - Pesan: `✓ Data berhasil tersimpan!`
   - Durasi: 4 detik

2. **Form direset otomatis**
   - Semua field menjadi kosong
   - Kembali ke Step 1
   - "Simpan Data" button hilang, "Selanjutnya →" muncul lagi

3. **Data tersimpan di localStorage**
   - Browser akan menyimpan data secara otomatis
   - Bahkan jika refresh halaman, data tetap ada

4. **Tabel data terisi**
   - Scroll ke bawah untuk melihat tabel "DATA TERSIMPAN"
   - Data pemilik, hewan, kunjungan, administrasi muncul di masing-masing tabel
   - Contoh:
     ```
     No | Nama Pemilik | No HP | ...
     1  | Budi Santoso | 0812345678 | ...
     ```

---

## 🔍 Cara Debug (Jika Ada Masalah)

### Buka Developer Console (F12):

1. **Tekan F12** untuk buka Developer Tools
2. **Tab "Console"** - Cari pesan-pesan berikut:

#### Jika berhasil submit:
```
=== SUBMIT HANDLER TRIGGERED ===
tempFormData setelah saveCurrentStepData: {pemilik: {...}, hewan: {...}, ...}
✓ Semua validasi passed
Data final sebelum push: {pemilik: {...}, hewan: {...}, ...}
allData setelah push: [...]
✓ Data setelah localStorage: {...}
✓ localStorage size: XXXX bytes
=== SUBMIT COMPLETE ===
```

#### Jika ada error validasi:
```
Validation errors: ["Step 1: Nama Pemilik harus diisi", ...]
```
- Pesan error akan muncul juga di notifikasi red di atas form

### Lihat Data localStorage:

1. **Tab "Application"** (di Dev Tools)
2. **Storage → Local Storage → file://...**
3. **Key: `animalFormData`**
4. **Value:** JSON dengan struktur data yang tersimpan

---

## 🧪 Test Alternatif (Tanpa Form Lengkap)

Buka file **`test.html`** yang sudah dibuat untuk test localStorage secara terpisah:

1. **Test 1: Data Sederhana**
   - Isi nama & email
   - Klik "Simpan Data Simple"
   - Klik "Load Data Simple"
   - Lihat data yang ter-restore

2. **Test 2: Data Form Lengkap**
   - Isi nama pemilik, no HP, email
   - Klik "Simpan Data Form"
   - Klik "Lihat Semua Data"
   - Lihat data di localStorage

3. **Test 3: Simulasi Submit**
   - Isi estimasi & diagnosis
   - Klik "Submit & Simpan"
   - Lihat localStorage terupdate

---

## 📱 Testing Checklist

### ✅ Dasar:
- [ ] Semua field dapat diisi (tidak crash)
- [ ] Navigasi antar step berjalan lancar
- [ ] Data tidak hilang saat pindah antar step
- [ ] Notifikasi muncul saat submit

### ✅ Validasi:
- [ ] Validasi Step 1: Coba submit tanpa isi nama → error muncul
- [ ] Validasi Step 2: Coba submit tanpa isi nama hewan → error muncul
- [ ] Validasi Step 3: Coba submit tanpa pilih alasan → error muncul
- [ ] Validasi Step 4: Boleh kosong, submit langsung jalan

### ✅ localStorage:
- [ ] Data tersimpan setelah submit
- [ ] Data persist setelah refresh halaman
- [ ] Tabel data menampilkan record yang baru

### ✅ Step-by-Step Enforcement:
- [ ] Coba klik circle Step 3 tanpa isi Step 1+2 → error muncul
- [ ] Setelah isi Step 1, Step 2 sekarang accessible
- [ ] Backward navigation (← Sebelumnya) selalu jalan

---

## 🎯 Output yang Diharapkan

Setelah sukses submit, seharusnya:

**Data Pemilik Table:**
| No | Nama Pemilik | No HP | Alamat | Email | Status |
|----|---|---|---|---|---|
| 1 | Budi Santoso | 0812345678 | Jl. Merdeka... | budi@email.com | Klien Baru |

**Data Hewan Table:**
| No | Nama | Jenis | Ras | ... |
|----|---|---|---|---|
| 1 | Fluffy | Kucing | Persia | ... |

**Data Kunjungan Table:**
| No | Tanggal | Jam | Nomor Antrian | Dokter | Ruang | Alasan |
|----|---|---|---|---|---|---|
| 1 | 2024-11-23 | 14:30 | 5 | Dr. Andi | Ruang A | Vaksinasi, Check-up |

**Data Administrasi Table:**
| No | Estimasi Biaya | Diagnosa | Obat/Tindakan | Riwayat |
|----|---|---|---|---|
| 1 | Rp 250.000 | Kucing sehat... | Vaksin FVRCP... | Kunjungan pertama |

---

## 🐛 Masalah Umum & Solusi

### Masalah: Tombol "Simpan Data" tidak muncul
- **Solusi:** Pastikan sudah sampai Step 4, tombol seharusnya muncul di langkah terakhir

### Masalah: Data tidak tersimpan meski notifikasi sukses
- **Solusi:** Periksa localStorage di Dev Tools (F12 → Application → Storage)
- Jika kosong, kemungkinan ada error di console

### Masalah: Form error "Field harus diisi" tapi sudah diisi
- **Solusi:** Refresh halaman atau clear localStorage dan coba lagi

### Masalah: Tidak bisa pindah ke Step 2
- **Solusi:** Pastikan semua field di Step 1 sudah diisi (5 field: nama, HP, alamat, email, status)

---

## 📞 Info File

- **index.html** - Main form
- **style.css** - Styling
- **script.js** - Logika form + localStorage
- **test.html** - Test localStorage terpisah

Semua file harus dalam satu folder: `/web/`

---

**Last Updated:** 23 November 2025
**Status:** ✅ Ready for testing
