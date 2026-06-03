const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware ayarları
app.use(cors());
app.use(express.json());

// 1. Tüm Ürünleri Getiren Endpoint (API Get İsteği)
app.get('/api/products', (req, requireResponse) => {
    const filePath = path.join(__dirname, 'products.json');
    
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return requireResponse.status(500).json({ error: "Veriler okunamadı." });
        }
        // JSON dosyasını parse edip frontend'e gönderiyoruz
        requireResponse.json(JSON.parse(data));
    });
});

// Sunucuyu başlatıyoruz
app.listen(PORT, () => {
    console.log(`Node.js sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});