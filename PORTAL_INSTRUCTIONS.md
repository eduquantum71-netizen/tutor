# Portal Tutor - Landing Page Instructions

## 🎯 Overview

Portal Tutor sekarang berfungsi sebagai **landing page/portal** yang mengarah ke web app yang sudah memiliki sistem login sendiri, dengan **feature buttons** yang bisa diklik untuk mengarah ke berbagai link.

## 🔗 Cara Menghubungkan ke Web App

### 1. Ganti URL Web App Utama
Edit file `/src/app/page.tsx` pada baris 50-52:

```typescript
const handleOpenWebApp = () => {
  // Ganti dengan URL web app yang sebenarnya
  window.open('https://your-webapp-url.com', '_blank')
}
```

### 2. Ganti URL Feature Buttons
Edit file `/src/app/page.tsx` pada baris 55-68:

```typescript
const handleRichContent = () => {
  // Ganti dengan URL untuk rich content
  window.open('https://your-content-url.com', '_blank')
}

const handleExpertTutors = () => {
  // Ganti dengan URL untuk expert tutors
  window.open('https://your-tutors-url.com', '_blank')
}

const handleCertification = () => {
  // Ganti dengan URL untuk certification
  window.open('https://your-certification-url.com', '_blank')
}
```

### 3. Opsi Pembukaan
- **`window.open(url, '_blank')`** - Membuka di tab baru
- **`window.location.href = url`** - Membuka di tab yang sama
- **`window.open(url, '_self')`** - Membuka di jendela yang sama

## 🎨 Fitur Landing Page

### ✅ Yang Sudah Ada:
- **Hero Section** dengan judul "Portal Tutor"
- **CTA Button** "Enter Learning Portal" 
- **Feature Buttons** (Rich Content, Expert Tutors, Certification) - **SEKARANG BISA DIKLIK!**
- **Statistics** (24/7 Access, 10,000+ Students, Expert Instructors)
- **Music Player** minimalis dengan lagu background
- **Animated Background** yang menarik
- **🐟 11 Ikan Koi** yang berenang keliling halaman - **BARU!**

### 🐟 Koi Fish Animation (Baru!):
- **11 Ikan Koi Realistis** dengan berbagai varietas koi Jepang
- **Varietas**: White Kohaku, Orange Kohaku, Black Showa, Gold Yamabuki, Red Hi Utsuri, Blue Asagi, Orange Ogon, Silver Platinum, Brown Chagoi, Pink Ginrin, Hot Pink Tancho
- **Ukuran**: 43px - 52px (lebih besar dan realistis)
- **4 Pola Renang**: Wide Circular, Large Figure 8, Wide S-Curve, Wide Diagonal
- **Sebaran Luas**: Ikan menyebar lebih luas di halaman (45% radius)
- **Kecepatan Berbeda**: Setiap ikan memiliki kecepatan unik (0.3 - 0.7)
- **Start Delay**: Ikan muncul secara bertahap (0 - 2.8 detik)
- **Animasi Halus**: Menggunakan requestAnimationFrame untuk performa optimal
- **Non-Interactive**: Ikan tidak mengganggu user interaction
- **Z-Index**: Posisi di belakang konten utama

### 🎨 Koi Fish Features (Realistis):
- **Body**: Bentuk oval dengan gradient warna natural
- **Koi Patterns**: Orange/red spots dan black scale patterns
- **Large Tail**: Ekor besar dengan detail多层
- **Dorsal Fin**: Sirip punggung yang proporsional
- **Pectoral Fins**: Sepasang sirip dada
- **Ventral Fins**: Sepasang sirip perut
- **Realistic Eyes**: Mata dengan pupil dan shadow
- **Mouth**: Mulut kecil yang realistis
- **Glow Effects**: Cahaya subtle yang natural

### 🎵 Music Player (Minimalis):
- **Tombol Play/Pause** kecil di pojok kanan atas
- Auto-play lagu background
- Design rounded button dengan glassmorphism effect
- Tidak ada progress bar atau kontrol yang rumit

### 🔘 Feature Buttons (Baru!):
- **Rich Content Button** - Mengarah ke URL content
- **Expert Tutors Button** - Mengarah ke URL tutors
- **Certification Button** - Mengarah ke URL certification
- **Hover Effects** - Scale transform dan arrow animation
- **Glassmorphism Design** - Background blur dengan transparansi
- **Interactive** - Arrow icon muncul saat hover

## 🔄 Alur Pengguna

1. User membuka Portal Tutor
2. Melihat landing page yang menarik dengan animasi
3. Musik background mulai bermain otomatis (bisa dihentikan dengan tombol play/pause)
4. User memiliki beberapa pilihan:
   - Klik "Enter Learning Portal" untuk web app utama
   - Klik "Rich Content" untuk materi pembelajaran
   - Klik "Expert Tutors" untuk informasi tutor
   - Klik "Certification" untuk program sertifikasi
5. Halaman terbuka di tab baru sesuai pilihan user

## 🎵 Cara Mengganti Lagu

Lihat instruksi di `/public/music/README.md`

## 🎵 Music Player Features:
- ✅ Auto-play dengan fallback untuk browser policy
- ✅ Tombol Play/Pause minimalis
- ✅ Glassmorphism design
- ✅ Hover effects
- ✅ Loop otomatis

## 🔘 Feature Buttons Features:
- ✅ Clickable dengan masing-masing URL
- ✅ Hover animations (scale + arrow)
- ✅ Glassmorphism design
- ✅ Color-coded icons
- ✅ Responsive design
- ✅ Smooth transitions

## 🚀 Ready to Use!

Website sudah siap digunakan. Cukup:
1. Ganti URL web app utama di fungsi `handleOpenWebApp`
2. Ganti URL feature buttons di fungsi `handleRichContent`, `handleExpertTutors`, `handleCertification`
3. (Opsional) Tambahkan file lagu yang diinginkan
4. Deploy website

**Note**: Pastikan semua URL yang dituju sudah memiliki halaman yang lengkap dan berfungsi.

## 🎨 Design Update:
- Music player minimalis dengan hanya tombol play/pause
- Feature cards sekarang menjadi clickable buttons
- Setiap button memiliki URL sendiri
- Hover effects dengan arrow animation
- Glassmorphism design yang konsisten
- **11 ikan koi** dengan animasi berenang yang menenangkan

## 🐟 Koi Fish Component:
- **Location**: `/src/components/KoiFish.tsx`
- **Type**: React functional component dengan TypeScript
- **Animation**: Real-time position calculation dengan requestAnimationFrame
- **Props**: `id`, `color`, `size`, `speed`, `path`, `delay`
- **Performance**: Optimized untuk smooth animation
- **Design**: Realistic koi fish dengan body, tail, fins, dan eyes

## 🎨 Customization:
Untuk mengubah ikan koi, edit array `koiFish` di `/src/app/page.tsx`:
- `color`: Warna ikan (hex code) - gunakan warna koi realistis
- `size`: Ukuran ikan dalam pixels (43-52px untuk realistis)
- `speed`: Kecepatan renang (0.3 - 0.7 untuk natural)
- `path`: Pola renang (0-3):
  - 0: Wide Circular (radius 45% x 35%)
  - 1: Large Figure 8 (radius 45% x 30%)
  - 2: Wide S-Curve (amplitude 25%)
  - 3: Wide Diagonal (amplitude 15%)
- `delay`: Jeda muncul dalam detik (0 - 2.8 untuk bertahap)

## 🌊 Swimming Patterns:
- **Wide Circular**: Ikan berenang melingkar dengan radius besar
- **Large Figure 8**: Ikan berenang membentuk angka 8 besar
- **Wide S-Curve**: Ikan berenang horizontal dengan gelombang lebar
- **Wide Diagonal**: Ikan berenang diagonal dengan pola gelombang

## 🎯 Visual Effects:
- **Auto-Rotation**: Ikan selalu menghadap arah renang
- **Koi Patterns**: Setiap ikan memiliki pola orange/red spots dan black scales
- **Gradient Body**: Warna body yang gradual dari solid ke transparent
- **Shadow Effects**: Bayangan dan glow untuk depth
- **Smooth Transitions**: Pergerakan natural tanpa glitch