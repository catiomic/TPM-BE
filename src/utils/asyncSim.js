// Promise ini menyimulasikan waktu tunggu layanan backend tanpa mengakses jaringan.
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

// Simulasi baca data: aplikasi tetap responsif ketika menunggu Promise.
export const simulateLoad = async (readData) => {
  await delay(500);
  return readData();
};

// Simulasi simpan dengan peluang gagal kecil untuk latihan try/catch.
export const simulateSave = async (saveData) => {
  await delay(700);
  if (Math.random() < 0.05) throw new Error("Simulasi gagal menyimpan. Silakan coba lagi.");
  return saveData();
};

// Simulasi hapus memakai jeda yang sama seperti permintaan ke layanan API.
export const simulateDelete = async (deleteData) => {
  await delay(500);
  return deleteData();
};
