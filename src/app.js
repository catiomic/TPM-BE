// Titik masuk CLI: membaca perintah manager dan menghubungkan modul aplikasi.
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import * as state from "./data/state.js";
import { categories, formatProduct, mergeChanges, validateProduct } from "./utils/helpers.js";
import { simulateDelete, simulateLoad, simulateSave } from "./utils/asyncSim.js";

const terminal = createInterface({ input, output });
// Membungkus prompt terminal supaya pemanggilan input lebih singkat.
const ask = (question) => terminal.question(question);

// Membaca seluruh stok secara asynchronous dan menampilkan status stoknya.
const showInventory = async () => {
  try {
    console.log("\nMemuat inventaris...");
    const products = await simulateLoad(state.getAll);
    if (products.length === 0) {
      console.log("Inventaris masih kosong.");
      return;
    }
    products.map(formatProduct).forEach((line) => console.log(line));
  } catch (error) {
    console.error(`Gagal memuat inventaris: ${error.message}`);
  }
};

// Meminta semua kolom barang; nilai lama ditampilkan sebagai petunjuk saat edit.
const askProduct = async (current = {}) => {
  console.log(`Kategori tersedia: ${categories.join(" / ")}`);
  return {
    nama: await ask(`Nama barang${current.nama ? ` [${current.nama}]` : ""}: `),
    kategori: await ask(`Kategori${current.kategori ? ` [${current.kategori}]` : ""}: `),
    jumlah: await ask(`Jumlah stok${current.jumlah !== undefined ? ` [${current.jumlah}]` : ""}: `),
    satuan: await ask(`Satuan${current.satuan ? ` [${current.satuan}]` : ""}: `),
    harga: await ask(`Harga per satuan dalam rupiah${current.harga !== undefined ? ` [${current.harga}]` : ""}: `),
    stokMinimum: await ask(`Batas minimum stok${current.stokMinimum !== undefined ? ` [${current.stokMinimum}]` : ""}: `),
    pemasok: await ask(`Nama pemasok${current.pemasok ? ` [${current.pemasok}]` : ""}: `),
  };
};

// Mengubah input teks menjadi tipe data yang sesuai sebelum validasi.
const normalizeProduct = (answers) => ({
  nama: answers.nama.trim(),
  kategori: answers.kategori.trim(),
  jumlah: Number(answers.jumlah),
  satuan: answers.satuan.trim(),
  harga: Number(answers.harga),
  stokMinimum: Number(answers.stokMinimum),
  pemasok: answers.pemasok.trim(),
});

// Menambah barang baru setelah input lolos validasi.
const createProduct = async () => {
  const data = normalizeProduct(await askProduct());
  const errors = validateProduct(data);
  if (errors.length) {
    errors.forEach((message) => console.log(`- ${message}`));
    return;
  }
  try {
    const item = await simulateSave(() => state.add(data));
    console.log(`Barang berhasil ditambahkan: ${formatProduct(item)}`);
  } catch (error) {
    console.error(error.message);
  }
};

// Mengedit barang berdasarkan ID; kolom yang dikosongkan tidak berubah.
const editProduct = async () => {
  const id = Number(await ask("ID barang yang ingin diedit: "));
  const current = state.findById(id);
  if (!current) {
    console.log("Barang dengan ID tersebut tidak ditemukan.");
    return;
  }
  console.log("Kosongkan kolom untuk mempertahankan nilai saat ini.");
  const changes = mergeChanges(current, await askProduct(current));
  const errors = validateProduct(changes);
  if (errors.length) {
    errors.forEach((message) => console.log(`- ${message}`));
    return;
  }
  try {
    const item = await simulateSave(() => state.update(id, changes));
    console.log(`Barang berhasil diperbarui: ${formatProduct(item)}`);
  } catch (error) {
    console.error(error.message);
  }
};

// Menghapus barang hanya setelah manager memberi konfirmasi.
const deleteProduct = async () => {
  const id = Number(await ask("ID barang yang ingin dihapus: "));
  const current = state.findById(id);
  if (!current) {
    console.log("Barang dengan ID tersebut tidak ditemukan.");
    return;
  }
  const confirmation = await ask(`Hapus ${current.nama}? (y/n): `);
  if (confirmation.toLowerCase() !== "y") {
    console.log("Penghapusan dibatalkan.");
    return;
  }
  try {
    const deleted = await simulateDelete(() => state.remove(id));
    console.log(deleted ? "Barang berhasil dihapus." : "Barang tidak ditemukan.");
  } catch (error) {
    console.error(`Gagal menghapus barang: ${error.message}`);
  }
};

// Menampilkan barang yang jumlahnya sudah mencapai atau melewati batas minimum.
const showLowStock = async () => {
  try {
    const products = await simulateLoad(state.getLowStock);
    if (products.length === 0) {
      console.log("Semua stok berada di atas batas minimum.");
      return;
    }
    console.log("\nPERLU RESTOCK:");
    products.forEach((product) => console.log(formatProduct(product)));
  } catch (error) {
    console.error(`Gagal memeriksa stok: ${error.message}`);
  }
};

// Loop utama menampilkan menu sampai manager memilih keluar.
const main = async () => {
  console.log("=== Sistem Inventaris Manager ===");
  console.log("Pantau barang, nilai persediaan, dan kebutuhan restock.");
  let running = true;
  while (running) {
    console.log("\n1. Lihat semua barang\n2. Tambah barang\n3. Edit barang\n4. Hapus barang\n5. Lihat stok rendah\n0. Keluar");
    const choice = (await ask("Pilih menu: ")).trim();
    switch (choice) {
      case "1": await showInventory(); break;
      case "2": await createProduct(); break;
      case "3": await editProduct(); break;
      case "4": await deleteProduct(); break;
      case "5": await showLowStock(); break;
      case "0": running = false; break;
      default: console.log("Pilihan tidak dikenal. Masukkan angka 0 sampai 5.");
    }
  }
  terminal.close();
  console.log("Sistem inventaris ditutup. Sampai jumpa!");
};

// Menangani error tak terduga agar terminal tetap ditutup dengan rapi.
main().catch((error) => {
  console.error(`Kesalahan aplikasi: ${error.message}`);
  terminal.close();
  process.exitCode = 1;
});
