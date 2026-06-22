const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());


const listReservasi = [
    { nama: "Tasya Nur Ramadhanti", whatsapp: "628123456789", tanggal: "2026-08-20", paket: "Gold Package", catatan: "Minta dekorasi nuansa pastel" },
    { nama: "Justin Hubner", whatsapp: "628987654321", tanggal: "2026-09-15", paket: "Bronze Package", catatan: "Acara akad saja" },
    { nama: "Mardani", whatsapp: "628112233445", tanggal: "2026-10-10", paket: "Platinum Package", catatan: "Butuh pawang hujan dan drone" },
    { nama: "Sulaiman Syuaib", whatsapp: "628556677889", tanggal: "2026-11-05", paket: "Gold Package", catatan: "-" },
    { nama: "Jepri", whatsapp: "628129988776", tanggal: "2026-12-01", paket: "Silver Package", catatan: "Katering vegetarian 50 porsi" }
];

app.post('/api/reservasi', (req, res) => {
    const { nama, whatsapp, tanggal, paket, catatan } = req.body;

    if (!nama || !whatsapp || !tanggal || !paket) {
        return res.status(400).json({ 
            success: false, 
            message: "Gagal menyimpan! Nama, Whatsapp, Tanggal, dan Paket wajib diisi." 
        });
    }

    const cleanWhatsApp = whatsapp.replace(/[^0-9]/g, '');

    const dataBaru = { 
        nama, 
        whatsapp: cleanWhatsApp, 
        tanggal, 
        paket, 
        catatan: catatan || "-" 
    };
    listReservasi.push(dataBaru);

    console.log("🟢 Reservasi Baru Masuk:", dataBaru);
    res.json({ 
        success: true, 
        message: "Sukses! Data reservasi Anda telah tersimpan di database." 
    });
});

app.get('/api/statistik', (req, res) => {
    try {

        const hitung = { 
            "Bronze Package": 0, 
            "Silver Package": 0, 
            "Gold Package": 0, 
            "Platinum Package": 0, 
            "Diamond Package": 0 
        };
        
        listReservasi.forEach(item => {
            if (hitung[item.paket] !== undefined) {
                hitung[item.paket]++;
            }
        });

        res.json({
            success: true,
            
            jumlahPerPaket: [
                hitung["Bronze Package"],
                hitung["Silver Package"],
                hitung["Gold Package"],
                hitung["Platinum Package"],
                hitung["Diamond Package"]
            ],

            dataMentah: listReservasi 
        });
        
    } catch (error) {
        console.error("🔴 Error pada server:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Terjadi kesalahan internal pada server saat mengolah data." 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Tasya Wedding Backend Server Active on Port: ${PORT}`);
    console.log(`Form Recipient API : http://localhost:${PORT}/api/reservasi`);
    console.log(`Graphs & Tables API: http://localhost:${PORT}/api/statistik`);
    console.log(`website server is in use.`);
});