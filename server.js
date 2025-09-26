const express = require('express');
const app = express();
const port = 8001;

// Middleware untuk cek Bearer Token
function authBearer(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  if (token !== 'my-secret-token') { // nanti bisa diganti sesuai kebutuhan
    return res.status(403).json({ message: 'Forbidden: Invalid token' });
  }

  next();
}

// Endpoint Hello World
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Route /api/about (public)
app.get('/api/about', (req, res) => {
  const team = [
    { id: 1, name: 'Andi',   job: 'Senior Programmer' },
    { id: 2, name: 'Budi',   job: 'Technical Report' },
    { id: 3, name: 'Cindy',  job: 'Front-end Programmer' },
    { id: 4, name: 'Deli',   job: 'UI/UX Designer' },
    { id: 5, name: 'Erlang', job: 'Marketing' }
  ];

  res.json(team);
});

// Endpoint Payments dengan proteksi authBearer
app.get('/api/payments', authBearer, (req, res) => {
  res.json([
    { id: 101, user: 'Andi', amount: 150000, status: 'Success', method: 'Bank Transfer' },
    { id: 102, user: 'Budi', amount: 250000, status: 'Pending', method: 'Credit Card' },
    { id: 103, user: 'Cici', amount: 50000, status: 'Failed', method: 'E-Wallet' }
  ]);
});

// Jalankan server
app.listen(port, () => {
  console.log(`🚀 Server berjalan di http://localhost:${port}`);
});
