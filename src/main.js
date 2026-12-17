import './style.css';

// 1. Tangkap elemen DOM
const formTransaksi = document.getElementById('transaksi-form');
const inputKeterangan = document.getElementById('keterangan');
const inputNominal = document.getElementById('nominal');
const inputTipe = document.getElementById('tipe');
const elSaldo = document.getElementById('total-saldo');
const elPemasukan = document.getElementById('total-pemasukan');
const elPengeluaran = document.getElementById('total-pengeluaran');
const listTransaksi = document.getElementById('daftar-transaksi');

// 2. State aplikasi dari localStorage
let transaksi = JSON.parse(localStorage.getItem('dataKeuangan')) || [];

// Helper: Format angka ke Rupiah (Arrow Function)
const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
};

// Helper: Simpan ke localStorage
const simpanData = () => {
  localStorage.setItem('dataKeuangan', JSON.stringify(transaksi));
};

// 3. Fungsi Hitung & Update Ringkasan Saldo (menggunakan .filter & .reduce)
const updateRingkasan = () => {
  const totalMasuk = transaksi
    .filter((item) => item.tipe === 'pemasukan')
    .reduce((total, item) => total + item.nominal, 0);

  const totalKeluar = transaksi
    .filter((item) => item.tipe === 'pengeluaran')
    .reduce((total, item) => total + item.nominal, 0);

  const saldo = totalMasuk - totalKeluar;

  elSaldo.textContent = formatRupiah(saldo);
  elPemasukan.textContent = `+ ${formatRupiah(totalMasuk)}`;
  elPengeluaran.textContent = `- ${formatRupiah(totalKeluar)}`;
};

// 4. Fungsi Render Daftar Transaksi
const renderTransaksi = () => {
  listTransaksi.innerHTML = '';

  if (transaksi.length === 0) {
    listTransaksi.innerHTML =
      '<li class="text-center text-sm text-[#52607A] py-4">Belum ada transaksi yang dicatat.</li>';
    updateRingkasan();
    return;
  }

  transaksi.forEach((item) => {
    // Destructuring object
    const { id, keterangan, nominal, tipe } = item;
    const isMasuk = tipe === 'pemasukan';

    const li = document.createElement('li');
    li.className = `flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[#D6C7B2] rounded-lg border-l-4 ${
      isMasuk ? 'border-l-emerald-500' : 'border-l-rose-500'
    }`;

    const divInfo = document.createElement('div');
    const pKet = document.createElement('p');
    pKet.className = 'font-medium text-sm text-[#1F2A44]';
    pKet.textContent = keterangan;

    const pNominal = document.createElement('p');
    pNominal.className = `text-xs font-semibold ${
      isMasuk ? 'text-emerald-600' : 'text-rose-600'
    }`;
    pNominal.textContent = `${isMasuk ? '+' : '-'} ${formatRupiah(nominal)}`;

    divInfo.appendChild(pKet);
    divInfo.appendChild(pNominal);

    const btnHapus = document.createElement('button');
    btnHapus.type = 'button';
    btnHapus.textContent = 'Hapus';
    btnHapus.className =
      'text-xs text-rose-600 border border-rose-600 px-2.5 py-1 rounded-md hover:bg-rose-600 hover:text-white transition-colors cursor-pointer';
    btnHapus.addEventListener('click', () => hapusTransaksi(id));

    li.appendChild(divInfo);
    li.appendChild(btnHapus);
    listTransaksi.appendChild(li);
  });

  updateRingkasan();
};

// 5. Tambah Transaksi Baru
formTransaksi.addEventListener('submit', (event) => {
  event.preventDefault();

  const keterangan = inputKeterangan.value.trim();
  const nominal = Number(inputNominal.value);
  const tipe = inputTipe.value;

  if (!keterangan || nominal <= 0) return;

  transaksi.unshift({
    id: Date.now(),
    keterangan,
    nominal,
    tipe,
  });

  simpanData();
  renderTransaksi();
  formTransaksi.reset();
  inputKeterangan.focus();
});

// 6. Hapus Transaksi
const hapusTransaksi = (id) => {
  transaksi = transaksi.filter((item) => item.id !== id);
  simpanData();
  renderTransaksi();
};

// Render awal
renderTransaksi();