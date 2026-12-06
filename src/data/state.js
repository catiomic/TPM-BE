// Modul ini menyimpan dan mengelola barang. Data hanya berada di memori proses.
let nextId = 3;
let inventory = [
  { id: 1, nama: "Kertas A4", kategori: "ATK", jumlah: 24, satuan: "rim", harga: 58000, stokMinimum: 10, pemasok: "Prima Office" },
  { id: 2, nama: "Tinta printer hitam", kategori: "Elektronik", jumlah: 4, satuan: "botol", harga: 92000, stokMinimum: 5, pemasok: "Toko Digital" },
];

// Mengembalikan salinan setiap item agar pemanggil tidak mengubah state langsung.
export const getAll = () => inventory.map((item) => ({ ...item }));

// Mencari barang memakai ID; find mengembalikan item pertama yang cocok.
export const findById = (id) => {
  const item = inventory.find((product) => product.id === Number(id));
  return item ? { ...item } : undefined;
};

// Menambahkan barang dengan ID unik, lalu push memasukkannya ke daftar.
export const add = (data) => {
  const item = { id: nextId++, ...data };
  inventory.push(item);
  return { ...item };
};

// Memperbarui barang yang sudah ada; findIndex memberi posisi item dalam array.
export const update = (id, changes) => {
  const index = inventory.findIndex((item) => item.id === Number(id));
  if (index === -1) return undefined;
  inventory[index] = { ...inventory[index], ...changes, id: inventory[index].id };
  return { ...inventory[index] };
};

// filter membuat daftar baru tanpa barang yang ID-nya dihapus.
export const remove = (id) => {
  const before = inventory.length;
  inventory = inventory.filter((item) => item.id !== Number(id));
  return inventory.length < before;
};

// Membuat ringkasan stok rendah untuk kebutuhan pemantauan manager.
export const getLowStock = () => inventory.filter((item) => item.jumlah <= item.stokMinimum);
