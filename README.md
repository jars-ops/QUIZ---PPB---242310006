# 🍽️ Jars Kitchen - Aplikasi Pemesanan Makanan Kantin

Aplikasi mobile untuk pemesanan makanan dan minuman di kantin dengan fitur autentikasi, daftar menu lengkap, perhitungan otomatis total pesanan, dan riwayat transaksi.

---

## 📋 Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Persyaratan Sistem](#persyaratan-sistem)
- [Instalasi](#instalasi)
- [Penggunaan](#penggunaan)
- [Struktur Proyek](#struktur-proyek)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Akun Demo](#akun-demo)
- [Algoritma & Logika Aplikasi](#algoritma--logika-aplikasi)

---

## 🎯 Fitur Utama

### 1. **Autentikasi Pengguna (Auth)**
- Login dengan username dan password
- Sistem autentikasi lokal dengan validasi kredensial
- Penyimpanan token dan data pengguna di AsyncStorage
- Logout dengan konfirmasi
- Greeting dinamis berdasarkan waktu (Pagi, Siang, Sore, Malam)

### 2. **Daftar Menu Lengkap**
- 35+ menu makanan dan minuman
- Tiga kategori: Indonesia (15 item), Internasional (10 item), Minuman (10 item)
- Gambar asli untuk setiap menu item
- Deskripsi detail produk
- Filter kategori dengan real-time search

### 3. **Sistem Keranjang & Checkout**
- Tambah/kurangi jumlah item
- Perhitungan total otomatis dengan pajak PPN 11%
- Ringkasan keranjang yang informatif
- Checkout dengan ID pesanan unik
- Hapus item dari keranjang

### 4. **Riwayat Pesanan & Transaksi**
- Daftar lengkap semua pesanan
- Status pesanan: Diproses, Selesai, Dibatalkan
- Detail setiap pesanan dengan breakdown harga
- Total belanja dan jumlah pesanan
- Fitur "Pesan Lagi" untuk reorder

### 5. **Profil Pengguna**
- Informasi pengguna lengkap
- Statistik pesanan dan transaksi
- Informasi tentang aplikasi
- Daftar fitur aplikasi
- Pengaturan dan logout

## 🚀 Penggunaan

### Login
1. Buka aplikasi dan lihat halaman login
2. Masukkan username: `fajar` dan password: `jr141125`
3. Klik tombol "Masuk"
4. Akan dialihkan ke halaman utama jika login berhasil

### Beranda (Home)
1. Pilih kategori menu atau cari produk
2. Klik "Tambah" untuk menambahkan item ke keranjang
3. Gunakan tombol +/- untuk mengubah jumlah item
4. Lihat ringkasan keranjang di bagian bawah
5. Klik "Pesan Sekarang" untuk checkout

### Riwayat Pesanan
1. Navigasi ke tab "Riwayat"
2. Lihat semua pesanan yang pernah dibuat
3. Klik pesanan untuk melihat detail lengkap
4. Lihat breakdown harga (Subtotal + PPN)
5. Gunakan "Pesan Lagi" untuk reorder (untuk pesanan yang sudah selesai)

### Profil
1. Navigasi ke tab "Profil"
2. Lihat informasi pengguna dan statistik
3. Baca daftar fitur aplikasi
4. Klik "Hapus Semua Data" untuk reset (membutuhkan konfirmasi)
5. Klik "Keluar Akun" untuk logout

---

## 🧠 Algoritma & Logika Aplikasi

### 1. **Autentikasi (AuthContext)**

```
Function Login(username, password):
  1. Validasi input (tidak kosong)
  2. Simulasi delay API (800ms)
  3. Validasi kredensial terhadap hardcoded user
  4. Jika valid:
     a. Generate token: "jk_token_" + timestamp
     b. Simpan ke AsyncStorage (AUTH_TOKEN_KEY, AUTH_USER_KEY)
     c. Update state (setUser, setIsLoggedIn = true)
     d. Return { success: true }
  5. Jika tidak valid:
     a. Return { success: false, message: "Username atau password salah!" }
  
Function CheckAuth():
  1. Cek AsyncStorage untuk token dan user data
  2. Jika ada: set user dan isLoggedIn = true
  3. Jika tidak ada: user = null, isLoggedIn = false
```

### 2. **Manajemen Keranjang (CartContext)**

```
Function AddItem(menuItem):
  1. Cek apakah item sudah ada di cart
  2. Jika ada: increment qty by 1
  3. Jika tidak:
     a. Create item object: {id, name, price, category, qty: 1}
     b. Push ke cartItems array
  4. Save ke AsyncStorage
  
Function UpdateQty(itemId, delta):
  1. Find item by ID
  2. Calculate newQty = currentQty + delta
  3. Jika newQty <= 0: remove dari cart
  4. Jika newQty > 0: update quantity
  5. Save ke AsyncStorage

Function Checkout():
  1. Validasi cart tidak kosong
  2. Create order object:
     a. Generate unique ID: "ORD-" + timestamp + random
     b. Map cart items ke order items
     c. Calculate subtotal, tax (11%), total
     d. Set date = current timestamp
     e. Set status = "diproses"
  3. Add ke orders array (prepend)
  4. Save orders ke AsyncStorage
  5. Clear cart
  6. Return order object untuk konfirmasi
```

### 3. **Perhitungan Harga**

```
Function CalculateTotal():
  1. Subtotal = Σ(item.price × item.qty) untuk setiap item
  2. Tax = Math.round(Subtotal × 0.11)
  3. Total = Subtotal + Tax
  
Contoh:
  - Nasi Goreng: 25000 × 1 = 25000
  - Es Teh: 5000 × 2 = 10000
  - Subtotal = 35000
  - Tax (11%) = 3850
  - Total = 38850
```

### 4. **Filter Menu**

```
Function GetFilteredMenu(category, searchQuery):
  1. Start dengan seluruh menuItems array
  2. Jika category !== 'semua':
     a. Filter: hanya items dengan category yang sesuai
  3. Jika searchQuery tidak kosong:
     a. Filter: search di name dan description (case-insensitive)
     b. Return items yang match
  4. Return filtered array
```

### 5. **Format Data**

```
Function FormatRupiah(amount):
  - Gunakan Intl.NumberFormat dengan locale 'id-ID'
  - Format: Currency IDR tanpa desimal
  - Contoh: 25000 → "Rp 25.000"

Function FormatDate(date):
  - Format: "15 Juni 2026 14:30"
  - Locale: Indonesia

Function GenerateOrderId():
  - Format: "ORD-" + Base36(timestamp) + "-" + Random(6 chars)
  - Contoh: "ORD-QU8M0A-FB9K2X"
```

### 6. **Auth Flow Diagram**

```
┌─────────────┐
│   App Start │
│  (Root)     │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ Check AsyncStorage
│ for token & user │
└──────┬───────────┘
       │
       ├─ Token exists?
       │  ├─ Yes → Load user data
       │  │   ├─ setIsLoggedIn = true
       │  │   └─ Show Tabs Navigation
       │  │
       │  └─ No
       │      ├─ setIsLoggedIn = false
       │      └─ Show Login Screen
       │
       ▼
   ┌─────────┐
   │ Display │
   │  Screen │
   └─────────┘
```

### 7. **Cart Checkout Flow**

```
┌──────────────┐
│ User Selects │
│   Checkout   │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ Validate Cart    │
│ Not Empty?       │
└──────┬───────────┘
       │
       ├─ No → Show Alert "Keranjang Kosong"
       │
       └─ Yes
           ▼
        ┌──────────────┐
        │ Generate     │
        │ Order ID     │
        └──────┬───────┘
               │
               ▼
        ┌──────────────┐
        │ Calculate    │
        │ Subtotal,    │
        │ Tax, Total   │
        └──────┬───────┘
               │
               ▼
        ┌──────────────┐
        │ Save to      │
        │ AsyncStorage │
        └──────┬───────┘
               │
               ▼
        ┌──────────────┐
        │ Clear Cart   │
        └──────┬───────┘
               │
               ▼
        ┌──────────────────┐
        │ Show Confirmation│
        │ Alert with       │
        │ Order Details    │
        └──────────────────┘
```