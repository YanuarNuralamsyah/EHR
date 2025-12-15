// server.js
const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());

const port = 3000;

app.get('/api/dashboard', (req, res) => {
  res.json({
    user: 'dr.joko',
    role: 'Dokter',
    totalPatients: 24,
    totalAccessToday: 15,
    blockchainTx: 68
  });
});

app.get('/api/patient-records', (req, res) => {
  res.json([
    {
      name: 'Ahmad Yusuf',
      diagnosis: 'Hipertensi',
      lastVisit: '2025-06-01',
      notes: 'Obat penurun tekanan darah diberikan.',
    },
    {
      name: 'Siti Nurhaliza',
      diagnosis: 'Diabetes Tipe 2',
      lastVisit: '2025-06-10',
      notes: 'Pemantauan kadar gula darah mingguan.',
    }
  ]);
});

app.get('/api/audit-log', (req, res) => {
  res.json([
    { user: 'dr.joko', action: 'viewed', patient: 'Ahmad Yusuf', time: '2025-06-20 10:20' },
    { user: 'dr.joko', action: 'edited', patient: 'Siti Nurhaliza', time: '2025-06-20 10:45' }
  ]);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

const crypto = require('crypto');

// Simulasi hash data medis
app.get('/api/blockchain-hash', (req, res) => {
  const data = {
    patientId: '123456',
    diagnosis: 'Diabetes Tipe 2',
    timestamp: new Date().toISOString()
  };

  const hash = crypto.createHash('sha256')
    .update(JSON.stringify(data))
    .digest('hex');

  res.json({
    hash,
    rawData: data
  });
});
