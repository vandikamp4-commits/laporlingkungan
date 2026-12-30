# Pemisahan data Supabase

Skema awal tersedia dalam dua file untuk dua proyek Supabase yang terpisah.

- `users.sql` berisi profil pengguna.
- `reports.sql` berisi laporan, riwayat, dukungan, penilaian, komentar, dan penghitung tiket.

ID petugas pada laporan dan riwayat merujuk ke ID profil pada proyek pengguna. Relasi antarproyek perlu diselesaikan melalui API aplikasi karena foreign key PostgreSQL tidak melintasi kedua proyek.

## Status

Skema ini adalah draf untuk ditinjau. Belum dijalankan pada Supabase dan belum menggantikan penyimpanan SQLite yang dipakai server saat ini. Data lama belum dipindahkan. Skema profil belum mencakup sistem autentikasi yang digunakan aplikasi.

Konfigurasi Vercel di root membangun frontend warga. API Express dan penyimpanan foto masih memerlukan integrasi deployment tersendiri. Jangan mempromosikan frontend ini ke produksi sebelum API dan penyimpanan tersedia serta alur laporan berhasil diuji.
