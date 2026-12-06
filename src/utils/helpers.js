// Fungsi bantuan murni untuk memvalidasi, menggabungkan, dan memformat barang.
export const categories = ["ATK", "Elektronik", "Kebersihan", "Makanan", "Lainnya"];

// Mengembalikan daftar kesalahan; array kosong berarti data barang valid.
export const validateProduct = ({ nama, kategori, jumlah, satuan, harga, stokMinimum, pemasok }) => {
  const errors = [];
  if (!nama?.trim()) errors.push("Nama barang wajib diisi.");
  if (!categories.includes(kategori)) errors.push(`Kategori harus salah satu: ${categories.join(", ")}.`);
  if (!Number.isInteger(Number(jumlah)) || Number(jumlah) < 0) errors.push("Jumlah stok harus bilangan bulat minimal 0.");
  if (!satuan?.trim()) errors.push("Satuan wajib diisi, misalnya pcs, rim, atau botol.");
  if (!Number.isFinite(Number(harga)) || Number(harga) < 0) errors.push("Harga harus angka minimal 0.");
  if (!Number.isInteger(Number(stokMinimum)) || Number(stokMinimum) < 0) errors.push("Batas minimum stok harus bilangan bulat minimal 0.");
  if (!pemasok?.trim()) errors.push("Nama pemasok wajib diisi.");
  return errors;
};

// Template literal menyusun satu baris ringkasan barang untuk CLI.
export const formatProduct = ({ id, nama, kategori, jumlah, satuan, harga, stokMinimum, pemasok }) => {
  const stockLabel = jumlah <= stokMinimum ? "STOK RENDAH" : "AMAN";
  return `#${id} | ${nama} | ${kategori} | Stok: ${jumlah} ${satuan} (min. ${stokMinimum}) | Harga: Rp${harga.toLocaleString("id-ID")} | Pemasok: ${pemasok} | ${stockLabel}`;
};

// Saat edit, input kosong mempertahankan data sebelumnya.
export const mergeChanges = (current, input) => ({
  nama: input.nama.trim() || current.nama,
  kategori: input.kategori.trim() || current.kategori,
  jumlah: input.jumlah.trim() ? Number(input.jumlah) : current.jumlah,
  satuan: input.satuan.trim() || current.satuan,
  harga: input.harga.trim() ? Number(input.harga) : current.harga,
  stokMinimum: input.stokMinimum.trim() ? Number(input.stokMinimum) : current.stokMinimum,
  pemasok: input.pemasok.trim() || current.pemasok,
});
