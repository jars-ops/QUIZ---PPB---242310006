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

---

## 💻 Persyaratan Sistem

- **Node.js**: v14 atau lebih tinggi
- **npm**: v6 atau lebih tinggi
- **Expo CLI**: versi terbaru
- **React Native**: 0.81.5
- **iOS/Android Device atau Emulator**

---

## 📦 Instalasi

### 1. Clone atau Setup Proyek
```bash
cd /Users/a1/Documents/QUIZ\ PPB
```

### 2. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 3. Install Peer Dependency yang Hilang
```bash
npm install --legacy-peer-deps react-native-worklets@^0.8.0
```

### 4. Jalankan Aplikasi
```bash
npx expo start
```

### 5. Buka di Device
- Tekan `i` untuk iOS Simulator
- Tekan `a` untuk Android Emulator
- Atau scan QR code dengan Expo Go app

---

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

## 📁 Struktur Proyek

```
QUIZ PPB/
├── app/                          # App Router (Expo Router)
│   ├── _layout.jsx              # Root layout dengan auth check
│   ├── auth/
│   │   └── login.jsx            # Login screen
│   └── (tabs)/
│       ├── _layout.jsx          # Bottom tabs navigation
│       ├── index.jsx            # Home/Beranda screen
│       ├── history.jsx          # Riwayat pesanan screen
│       └── profile.jsx          # Profil pengguna screen
│
├── components/                   # Reusable components
│   ├── HeroBanner.jsx           # Promotional banner
│   ├── MenuCard.jsx             # Menu item card dengan gambar
│   ├── CartItem.jsx             # Cart item display
│   ├── CartSummary.jsx          # Cart summary card
│   └── HistoryCard.jsx          # History item card
│
├── constants/                    # Constants & Contexts
│   ├── Colors.js                # Color palette
│   ├── menu_data.js             # Menu items data dengan gambar
│   ├── AuthContext.js           # Authentication context
│   └── CartContext.js           # Cart management context
│
├── assets/
│   └── image/                   # Menu item images
│       └── [33+ food images]
│
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
├── babel.config.js              # Babel configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Documentation (file ini)
```

---

## 🔧 Teknologi yang Digunakan

### Frontend Framework
- **React Native** (0.81.5) - Framework untuk mobile app
- **React** (19.1.0) - JavaScript library
- **Expo** (54.0.0) - Development platform

### Navigation
- **Expo Router** (6.0.24) - File-based routing untuk React Native
- **React Native Screens** (4.16.0) - Native screen management

### State Management & Storage
- **Context API** - State management untuk Auth dan Cart
- **AsyncStorage** (2.2.0) - Local storage untuk persist data

### UI & Styling
- **React Native** - Built-in components dan StyleSheet
- **React Native Reanimated** (4.1.1) - Smooth animations
- **React Native Safe Area Context** (5.6.0) - Safe area handling

### Development Tools
- **TypeScript** (5.3.3) - Type checking
- **Babel** (7.25.0) - JavaScript transpiler
- **Expo Metro Runtime** - JavaScript runtime

---

## 👤 Akun Demo

Gunakan kredensial berikut untuk login:

| Field | Nilai |
|-------|-------|
| **Username** | `fajar` |
| **Password** | `jr141125` |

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

### 8. **Data Persistence**

```
AsyncStorage Keys:
- "jk_auth_token"    → Auth token string
- "jk_user"          → User object (JSON)
- "jk_cart"          → Cart items array (JSON)
- "jk_orders"        → Orders array (JSON)

Contoh CartItem Structure:
{
  id: 1,
  name: "Nasi Goreng Spesial",
  price: 25000,
  category: "indonesia",
  qty: 2,
  img: require(...) // hanya di memory, tidak di storage
}

Contoh Order Structure:
{
  id: "ORD-QU8M0A-FB9K2X",
  items: [
    { id: 1, name: "...", price: 25000, qty: 1, subtotal: 25000 },
    { id: 26, name: "Es Teh", price: 5000, qty: 2, subtotal: 10000 }
  ],
  subtotal: 35000,
  tax: 3850,
  total: 38850,
  totalItems: 3,
  date: "2026-06-10T14:30:00.000Z",
  status: "diproses"
}
```

### 9. **Bottom Tabs Navigation**

```
Navigation Structure:

Root Layout (_layout.jsx)
├─ isLoggedIn = false
│  └─ Stack Navigator
│     └─ auth/login.jsx
│
└─ isLoggedIn = true
   └─ Tabs Navigator (Bottom Tabs)
      ├─ (tabs)/index.jsx        [🏠 Beranda]
      ├─ (tabs)/history.jsx      [📋 Riwayat]
      └─ (tabs)/profile.jsx      [👤 Profil]
```

---

## 📸 UI Components

### MenuCard
- Image display (dengan fallback ke emoji)
- Category badge
- Nama dan harga
- Tombol tambah/edit quantity
- Responsive design

### CartSummary
- Subtotal display
- PPN calculation display
- Total calculation dengan border separator
- Dynamic styling

### HistoryCard
- Order ID dan tanggal
- Item chips untuk quick view
- Status badge dengan warna berbeda
- Expandable detail dengan breakdown

---

## 🛠️ Tips Pengembangan

### Menambah Menu Baru
1. Buka `constants/menu_data.js`
2. Tambah object baru ke array `menuItems`
3. Reference gambar dari `assets/image/`
4. Update kategori sesuai kebutuhan

### Mengubah Pajak
Edit value `TAX_RATE` di `constants/CartContext.js` (default: 0.11 = 11%)

### Mengubah Kredensial Login
Edit di `constants/AuthContext.js`:
```javascript
const VALID_USERNAME = 'fajar';
const VALID_PASSWORD = 'jr141125';
```

---

## 📝 Catatan

- Aplikasi menggunakan local authentication (bukan external API)
- Semua data disimpan di device menggunakan AsyncStorage
- Logout otomatis saat restart aplikasi jika tidak ada token
- Images dioptimalkan untuk performa

---

## 👨‍💻 Pengembang

**Aplikasi Jars Kitchen**  
Dibuat dengan ❤️ menggunakan React Native & Expo

---

## 📄 Lisensi

Aplikasi ini adalah project pembelajaran untuk sistem pemesanan makanan kantin.

---

**Selamat menggunakan Jars Kitchen! 🍽️✨**
