// Mengambil data dari penyimpanan browser
let dataAbsen = JSON.parse(
    localStorage.getItem("dataAbsen")
) || [];


// Menampilkan jam secara langsung
function updateJam() {

    const sekarang = new Date();

    document.getElementById("jam").innerText =
        sekarang.toLocaleTimeString("id-ID");

    document.getElementById("tanggal").innerText =
        sekarang.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

setInterval(updateJam, 1000);
updateJam();


// Fungsi absen
function absen() {

    const namaInput = document.getElementById("nama");
    const nama = namaInput.value.trim();

    if (nama === "") {
        alert("Silakan masukkan nama terlebih dahulu!");
        return;
    }

    const sekarang = new Date();

    const tanggal = sekarang.toLocaleDateString(
        "id-ID",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    const jam = sekarang.toLocaleTimeString("id-ID");

    const tanggalKey = [
        sekarang.getFullYear(),
        String(sekarang.getMonth() + 1).padStart(2, "0"),
        String(sekarang.getDate()).padStart(2, "0")
    ].join("-");

    const dataBaru = {
        nama: nama,
        tanggal: tanggal,
        tanggalKey: tanggalKey,
        jam: jam
    };

    dataAbsen.unshift(dataBaru);

    localStorage.setItem(
        "dataAbsen",
        JSON.stringify(dataAbsen)
    );

    alert("Absensi berhasil disimpan!");

    namaInput.value = "";

    tampilkanData();
}


// Menampilkan history
function tampilkanData() {

    const tabel = document.getElementById("riwayat");

    const pencarian = document.getElementById("cari")
        .value.toLowerCase();

    tabel.innerHTML = "";

    const hasil = dataAbsen.filter(item =>
        item.nama.toLowerCase().includes(pencarian)
    );

    if (hasil.length === 0) {

        tabel.innerHTML = `
            <tr>
                <td colspan="4" class="empty">
                    Belum ada data absensi
                </td>
            </tr>
        `;
    }

    hasil.forEach((item, index) => {

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(item.nama)}</td>
                <td>${escapeHTML(item.tanggal)}</td>
                <td>${escapeHTML(item.jam)}</td>
            </tr>
        `;
    });


    // Menghitung total absensi
    document.getElementById("total").innerText =
        dataAbsen.length;


    // Menghitung absensi hari ini
    const sekarang = new Date();

    const hari = [
        sekarang.getFullYear(),
        String(sekarang.getMonth() + 1).padStart(2, "0"),
        String(sekarang.getDate()).padStart(2, "0")
    ].join("-");

    const jumlahHariIni = dataAbsen.filter(
        item => item.tanggalKey === hari
    ).length;

    document.getElementById("hariIni").innerText =
        jumlahHariIni;
}


// Mencegah input nama dibaca sebagai HTML
function escapeHTML(teks) {

    return String(teks).replace(/[&<>"']/g, function(karakter) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[karakter];

    });
}


// Menghapus semua history
function hapusSemua() {

    const yakin = confirm(
        "Apakah Anda yakin ingin menghapus semua history?"
    );

    if (yakin) {

        dataAbsen = [];

        localStorage.removeItem("dataAbsen");

        tampilkanData();
    }
}


// Menampilkan data ketika halaman dibuka
tampilkanData();