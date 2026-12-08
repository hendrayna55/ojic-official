export const formatCurrency = (value) => {
    // Jika tidak ada value, kembalikan string kosong
    if (!value) return '';
    
    // Bersihkan value dari non-digit dan non-desimal (jika ada), lalu ubah ke string
    const stringValue = String(value).replace(/[^\d.-]/g, '');

    // Cek apakah nilai yang diinput adalah angka yang valid
    const parsedValue = parseFloat(stringValue);

    // Jika tidak valid atau kosong setelah dibersihkan, kembalikan string kosong
    if (isNaN(parsedValue)) return '';
    
    // Format angka ke dalam format currency lokal Indonesia (id-ID)
    return new Intl.NumberFormat('id-ID').format(parsedValue);
};

export const parseCurrency = (value) => {
    if (!value) return '';
    // Cukup hapus semua karakter yang bukan angka
    return String(value).replace(/[^\d]/g, '');
};

export const formatRupiah = (value) => {
    const amount = parseFloat(value ?? 0);
    const formatted = new Intl.NumberFormat('id-ID', {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0, // tidak tampilkan desimal
        maximumFractionDigits: 0, // tidak tampilkan desimal
    }).format(amount);

    return formatted;
}

export const handleAmountChange = (value) => {
    // Ambil nilai mentah dari input yang diformat
    const rawValue = parseCurrency(value);
    return rawValue;
};

export const handleDiscountChange = (value) => {
    // Ambil nilai mentah dari input yang diformat
    const rawValue = parseCurrency(value);
    return rawValue;
};