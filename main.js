// Mengambil seluruh elemen DOM yang diperlukan dari Form Booking
const sportSelect = document.getElementById('sport-select');
const durationSelect = document.getElementById('duration-select');
const studentSelect = document.getElementById('student-select');
const priceDisplay = document.getElementById('total-price-display');
const studentNote = document.getElementById('student-note');
const bookingForm = document.getElementById('booking-form');

/**
 * Fungsi untuk menghitung harga sewa real-time berdasarkan opsi input pengguna
 */
function updatePrice() {
    let basePrice = parseInt(sportSelect.value);
    let duration = parseInt(durationSelect.value);
    let isStudent = studentSelect.value === 'yes';

    // Kalkulasi Total Awal
    let grandTotal = basePrice * duration;

    // Logika Diskon Mahasiswa 20%
    if (isStudent) {
        grandTotal = grandTotal * 0.8; 
        studentNote.classList.remove('hidden');
    } else {
        studentNote.classList.add('hidden');
    }

    // Mengubah tampilan teks harga dengan format rupiah mata uang Indonesia (Rp)
    priceDisplay.innerText = 'Rp ' + grandTotal.toLocaleString('id-ID');
}

// Menambahkan Event Listener agar harga berubah secara otomatis tiap kali opsi diganti
sportSelect.addEventListener('change', updatePrice);
durationSelect.addEventListener('change', updatePrice);
studentSelect.addEventListener('change', updatePrice);

// Event Listener saat formulir dikirim (Submit)
bookingForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah reload halaman bawaan form browser
    alert('🎉 SIMULASI RESERVASI BERHASIL!\n\nData pesanan Anda tersimpan sementara. Sistem produksi asli akan mengarahkan Anda langsung ke gerbang pembayaran online (E-Wallet / VA Bank).');
});

// Menjalankan fungsi kalkulasi pertama kali saat halaman berhasil dimuat lengkap
document.addEventListener('DOMContentLoaded', updatePrice);