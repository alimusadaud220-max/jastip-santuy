// Navigasi Menu Sidebar
const menuBtns = document.querySelectorAll('.menu-btn');
const pageViews = document.querySelectorAll('.page-view');

function bukaHalaman(pageId) {
  menuBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-page') === pageId);
  });
  pageViews.forEach((view) => {
    view.classList.toggle('active', view.id === pageId);
  });
}

menuBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    bukaHalaman(btn.getAttribute('data-page'));
  });
});

// Klik "Titipkan Pakaian Ini" dari Katalog Foto Pakaian
function buatOrderDariKatalog(namaPakaian, namaJastiper, fee) {
  bukaHalaman('order');
  document.getElementById('ordPakaian').value = namaPakaian;
  document.getElementById('ordJastiper').value = `${namaJastiper}|${fee}`;
  document.getElementById('ordFee').value = fee;
  document.getElementById('ordPenitip').focus();
}

// Sinkronisasi dropdown jastiper di form order
const ordJastiper = document.getElementById('ordJastiper');
const ordFee = document.getElementById('ordFee');

if (ordJastiper) {
  ordJastiper.addEventListener('change', function () {
    const [, fee] = this.value.split('|');
    ordFee.value = fee;
  });
}

// Simpan Data Penitip Baru
let jumlahPenitip = 5;
const formPenitipBaru = document.getElementById('formPenitipBaru');
const tabelDataPenitip = document.querySelector('#tabelDataPenitip tbody');

if (formPenitipBaru) {
  formPenitipBaru.addEventListener('submit', function (e) {
    e.preventDefault();
    jumlahPenitip += 1;

    const nama = document.getElementById('inNamaPenitip').value.trim();
    const wa = document.getElementById('inWaPenitip').value.trim();
    const kota = document.getElementById('inKotaPenitip').value.trim();
    const baju = document.getElementById('inBajuPenitip').value.trim();

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>#PN-0${jumlahPenitip}</td>
      <td><strong>${nama}</strong></td>
      <td>${wa}</td>
      <td>${kota}</td>
      <td>${baju}</td>
      <td><span class="pill pill-green">Aktif</span></td>
    `;
    tabelDataPenitip.prepend(row);
    document.getElementById('dashTotalPenitip').textContent = `${jumlahPenitip} Orang`;
    formPenitipBaru.reset();
    alert('Data penitip baru berhasil disimpan!');
  });
}

// Simpan Order Titipan Baru
const formOrderBaru = document.getElementById('formOrderBaru');
const tabelOrder = document.querySelector('#tabelOrder tbody');

if (formOrderBaru) {
  formOrderBaru.addEventListener('submit', function (e) {
    e.preventDefault();
    const penitip = document.getElementById('ordPenitip').value.trim();
    const pakaian = document.getElementById('ordPakaian').value.trim();
    const [jastiper] = ordJastiper.value.split('|');
    const fee = parseInt(ordFee.value, 10) || 0;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${penitip}</strong></td>
      <td>${pakaian}</td>
      <td>${jastiper}</td>
      <td>Rp ${fee.toLocaleString('id-ID')}</td>
      <td><span class="pill pill-amber">Baru Dipesan</span></td>
    `;
    tabelOrder.prepend(row);
    formOrderBaru.reset();
    ordFee.value = '25000';
    alert('Order titipan pakaian berhasil ditambahkan!');
  });
}

// Catat Transaksi Kas di Laporan Keuangan
let totalPendapatan = 1450000;
const formKasBaru = document.getElementById('formKasBaru');
const tabelKeuangan = document.querySelector('#tabelKeuangan tbody');

if (formKasBaru) {
  formKasBaru.addEventListener('submit', function (e) {
    e.preventDefault();
    const ket = document.getElementById('kasKet').value.trim();
    const jenis = document.getElementById('kasJenis').value;
    const nominal = parseInt(document.getElementById('kasNominal').value, 10) || 0;

    if (jenis === 'masuk') {
      totalPendapatan += nominal;
    } else {
      totalPendapatan -= nominal;
    }

    const formatted = `Rp ${totalPendapatan.toLocaleString('id-ID')}`;
    document.getElementById('laporanTotalPendapatan').textContent = formatted;
    document.getElementById('dashTotalPendapatan').textContent = formatted;

    const badge =
      jenis === 'masuk'
        ? '<span class="pill pill-green">Kas Masuk</span>'
        : '<span class="pill pill-red">Kas Keluar</span>';

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>16 Des 2026</td>
      <td>${ket}</td>
      <td>${badge}</td>
      <td>Rp ${nominal.toLocaleString('id-ID')}</td>
    `;
    tabelKeuangan.prepend(row);
    formKasBaru.reset();
    alert('Transaksi kas berhasil dicatat!');
  });
}
