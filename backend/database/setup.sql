-- ============================================
--  DAPUR SOFIE — Setup Database MySQL
--  Salin & jalankan seluruh script ini di MySQL
-- ============================================

-- 1. Buat database
CREATE DATABASE IF NOT EXISTS catering_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 2. Gunakan database
USE catering_db;

-- 3. Buat tabel orders
CREATE TABLE IF NOT EXISTS orders (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(255)  NOT NULL              COMMENT 'Nama pemesan',
    address       TEXT          NOT NULL              COMMENT 'Alamat pengiriman',
    quantity      INT           NOT NULL              COMMENT 'Jumlah porsi',
    notes         TEXT          DEFAULT NULL          COMMENT 'Catatan umum',
    special_notes TEXT          DEFAULT NULL          COMMENT 'Catatan khusus (alergi, preferensi menu, dll)',
    delivery_date DATE          NOT NULL              COMMENT 'Tanggal pengiriman',
    status        VARCHAR(50)   NOT NULL DEFAULT 'Pending'
                                CHECK (status IN ('Pending','Processing','Completed','Cancelled'))
                                                      COMMENT 'Status pesanan',
    created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Waktu pesanan dibuat'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. (Opsional) Tambah data contoh untuk test
INSERT INTO orders (name, address, quantity, notes, special_notes, delivery_date, status) VALUES
(
  'Budi Santoso',
  'Jl. Merdeka No. 10, Menteng, Jakarta Pusat',
  200,
  'Acara pernikahan, mohon lengkapi dengan alat makan.',
  'Beberapa tamu alergi seafood, harap tidak ada udang atau cumi.',
  DATE_ADD(CURDATE(), INTERVAL 7 DAY),
  'Pending'
),
(
  'Sari Dewi',
  'Jl. Sudirman Kav. 5, Senayan, Jakarta Selatan',
  100,
  'Mohon dikirim pukul 11.00 WIB.',
  NULL,
  DATE_ADD(CURDATE(), INTERVAL 3 DAY),
  'Processing'
),
(
  'Ahmad Fauzi',
  'Gedung Graha Dipta Lt. 3, Jl. TB Simatupang No. 88, Jakarta Selatan',
  75,
  'Seminar kantor, sajikan dalam box makan siang.',
  'Ada peserta vegetarian sekitar 10 orang.',
  DATE_ADD(CURDATE(), INTERVAL 14 DAY),
  'Completed'
);

-- 5. Verifikasi — tampilkan semua pesanan
SELECT * FROM orders;
