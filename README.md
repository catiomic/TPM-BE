SISTEM INVENTARIS MANAGER

Program ini membantu manager mencatat barang, memperbarui stok, melihat harga barang, dan memeriksa barang yang perlu di-restock.
Program dibuat dalam bentuk CLI. Artinya, program dijalankan dan digunakan lewat terminal, bukan lewat halaman web. Program memakai Node.js dan tidak memakai Express, database, atau paket tambahan.

CARA MENJALANKAN

Buka folder proyek di Visual Studio Code.
Buka menu Terminal, lalu pilih New Terminal.
Pastikan terminal berada di dalam folder proyek.
Ketik perintah berikut, lalu tekan Enter:

npm start

Kalau tidak, open cmd didirectory folder awal, lalu ketik 'npm start' dan enter

MENU PROGRAM

Lihat semua barang
Menampilkan daftar barang, kategori, jumlah stok, satuan, harga, pemasok, dan status stok.

Tambah barang
Meminta nama barang, kategori, jumlah, satuan, harga, batas minimum stok, dan nama pemasok.

Edit barang
Mengubah data barang berdasarkan ID. Saat mengedit, tekan Enter pada kolom yang tidak ingin diubah.

Hapus barang
Menghapus barang setelah manager mengonfirmasi penghapusan.

Lihat stok rendah
Menampilkan barang yang jumlahnya sudah sama dengan atau kurang dari batas minimum.

Keluar
Menutup program.

ISI FOLDER DAN FILE

src
Folder yang berisi kode utama aplikasi.

src/app.js
Menampilkan menu, membaca input manager dari terminal, lalu memanggil fungsi yang diperlukan.

src/data/state.js
Menyimpan daftar barang sementara di dalam array. File ini berisi fungsi untuk melihat, mencari, menambah, mengedit, menghapus, dan memeriksa stok rendah.

src/utils/helpers.js
Berisi daftar kategori, pemeriksaan input, penggabungan perubahan saat edit, dan penyusunan ringkasan barang.

src/utils/asyncSim.js
Menirukan proses backend yang memerlukan waktu. File ini memakai Promise dan timer untuk simulasi baca, simpan, dan hapus. Simulasi simpan dapat gagal sesekali agar penanganan error bisa dipelajari.

package.json
Mengatur proyek sebagai ES Module dan menyediakan perintah npm start.

.gitignore
Mencantumkan file sementara yang tidak perlu disertakan dalam Git.

ALUR SAAT MENAMBAH BARANG

app.js meminta data barang dari manager.
Input angka diubah menjadi angka, lalu helpers.js memeriksa apakah datanya valid.
Jika ada kesalahan, program menampilkan pesan dan tidak menyimpan barang.
Jika datanya benar, asyncSim.js menunggu sebentar untuk menirukan proses penyimpanan.
state.js menambahkan barang ke array dan memberikan ID.
app.js menampilkan ringkasan barang yang berhasil ditambahkan.
Jika proses simulasi gagal, blok try...catch menampilkan pesan error.

KONSEP JAVASCRIPT YANG DIGUNAKAN

Program menggunakan modul import dan export, arrow function, template literal, destructuring, spread operator, serta metode array push, map, filter, find, findIndex, dan forEach.
Untuk latihan proses asynchronous, program menggunakan async/await, Promise, timer, dan try...catch.

TENTANG DATA
Program memiliki dua barang contoh
    Perubahan data hanya tersimpan ketika program berjalan. Setelah program ditutup, barang yang ditambahkan atau diedit tidak disimpan. Ini karena data saat ini masih di pake memori, belum pake database atau REST API.

KENAPA TIDAK MEMAKAI SERVER
Program ini berbentuk CLI, jadi Node.js menjalankannya langsung di terminal. Local Static Server digunakan untuk membuka halaman web di browser. Express biasanya digunakan untuk membuat server backend dan API. Karena versi ini tidak memiliki halaman web maupun API, keduanya belum diperlukan (sebelumnya, mohon maaf saya tidak terbiasa membuat web dan lebih conding ke CLI, selain itu waktu tidak mencukupi.)
