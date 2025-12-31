# Dokumentasi Integrasi API Laravel

## Setup

1. **Copy file .env.example ke .env**
   ```bash
   cp .env.example .env
   ```

2. **Edit file .env dan sesuaikan URL API**
   ```
   VITE_API_BASE_URL=http://localhost:8000/api/v1
   ```

3. **Update src/js/api.js untuk menggunakan environment variable**
   ```javascript
   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
   ```

## Endpoint yang Sudah Terintegrasi

### 1. Authentication (`authAPI`)
- ✅ `POST /login` - Login user
- ✅ `POST /logout` - Logout user
- ✅ `GET /me` - Get current user info

### 2. Karyawan (`karyawanAPI`)
- ✅ `GET /karyawan/profile` - Get user profile
- ✅ `PUT /karyawan/profile` - Update user profile

### 3. Jadwal (`jadwalAPI`)
- ✅ `GET /jadwal` - Get all jadwal
- ✅ `GET /jadwal/today` - Get jadwal hari ini
- ✅ `GET /jadwal/shifts` - Get all shifts

### 4. Cuti (`cutiAPI`)
- ✅ `GET /cuti` - Get all cuti
- ✅ `POST /cuti` - Create pengajuan cuti
- ✅ `GET /cuti/saldo` - Get saldo cuti

### 5. Izin (`izinAPI`)
- ✅ `GET /izin` - Get all izin
- ✅ `POST /izin` - Create pengajuan izin

### 6. Absensi (`absensiAPI`)
- ✅ `GET /absensi` - Get all absensi
- ✅ `GET /absensi/today` - Get absensi hari ini
- ✅ `POST /absensi/clock-in` - Clock in
- ✅ `POST /absensi/clock-out` - Clock out
- ✅ `GET /absensi/locations` - Get allowed locations
- ✅ `GET /absensi/statistics` - Get statistics

## Halaman yang Sudah Terintegrasi

### 1. Login (`login.f7`)
- Menggunakan `authAPI.login()`
- Menyimpan token ke localStorage
- Redirect ke dashboard setelah login sukses

### 2. Dashboard (`dashboard.f7`)
- Fetch `absensiAPI.getToday()` - Status clock in/out hari ini
- Fetch `absensiAPI.getStatistics()` - Statistik kehadiran
- Fetch `absensiAPI.getAll()` - Riwayat absensi terbaru
- Logout menggunakan `authAPI.logout()`

### 3. Absensi (`absensi.f7`)
- Fetch `absensiAPI.getToday()` - Status absensi hari ini
- Clock In menggunakan `absensiAPI.clockIn(lat, lng, location)`
- Clock Out menggunakan `absensiAPI.clockOut(lat, lng, location)`
- Deteksi GPS location otomatis

### 4. Jadwal (`jadwal.f7`)
- Fetch `jadwalAPI.getAll()` - Jadwal minggu ini
- Fetch `jadwalAPI.getShifts()` - Informasi shift

### 5. Profil (`profil.f7`)
- Fetch `karyawanAPI.getProfile()` - Data profil user
- Logout menggunakan `authAPI.logout()`

## Format Response API yang Diharapkan

### Login Response
```json
{
  "success": true,
  "token": "1|xxxxx...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Absensi Today Response
```json
{
  "success": true,
  "data": {
    "clock_in": "08:00",
    "clock_out": "17:00"
  }
}
```

### Statistics Response
```json
{
  "success": true,
  "data": {
    "hadir": 22,
    "izin": 2,
    "cuti": 1,
    "alpha": 0
  }
}
```

### Jadwal Response
```json
{
  "success": true,
  "data": [
    {
      "tanggal": "Senin, 30 Des 2025",
      "shift_name": "Shift Pagi",
      "jam_mulai": "08:00",
      "jam_selesai": "17:00",
      "is_today": true,
      "is_libur": false
    }
  ]
}
```

### Profile Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "employee_id": "EMP001",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+62 812-3456-7890",
    "position": "Staff",
    "department": "IT Department"
  }
}
```

## Error Handling

Semua error dari API akan ditangkap dan ditampilkan ke user dengan alert/toast:

```javascript
try {
  const response = await authAPI.login(username, password);
  // success
} catch (error) {
  // error.message akan ditampilkan ke user
  $f7.dialog.alert(error.message, 'Error');
}
```

## CORS Configuration

Pastikan Laravel API sudah configure CORS dengan benar:

**config/cors.php**
```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:5173', 'http://localhost:3000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

## Testing

1. Pastikan Laravel API berjalan di `http://localhost:8000`
2. Jalankan PWA dengan `npm run dev`
3. Buka browser di `http://localhost:5173`
4. Login dengan credentials yang valid
5. Test semua fitur

## Catatan Penting

- Token disimpan di `localStorage` dengan key `token`
- Setiap request ke API akan otomatis include Authorization header
- Jika token expired, user akan diarahkan ke halaman login
- Geolocation API digunakan untuk clock in/out
- Pastikan browser support Geolocation API
