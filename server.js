const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Buat folder data jika belum ada
fs.mkdir(DATA_DIR, { recursive: true });

// GET: Ambil data
app.get('/api/storage/:key', async (req, res) => {
  try {
    const filePath = path.join(DATA_DIR, `${req.params.key}.json`);
    const data = await fs.readFile(filePath, 'utf8');
    res.json({ key: req.params.key, value: data, shared: false });
  } catch (error) {
    res.status(404).json({ error: 'Key not found' });
  }
});

// POST: Simpan data
app.post('/api/storage/:key', async (req, res) => {
  try {
    const filePath = path.join(DATA_DIR, `${req.params.key}.json`);
    await fs.writeFile(filePath, req.body.value, 'utf8');
    res.json({ key: req.params.key, value: req.body.value, shared: false });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save data' });
  }
});

// DELETE: Hapus data
app.delete('/api/storage/:key', async (req, res) => {
  try {
    const filePath = path.join(DATA_DIR, `${req.params.key}.json`);
    await fs.unlink(filePath);
    res.json({ key: req.params.key, deleted: true, shared: false });
  } catch (error) {
    res.status(404).json({ error: 'Key not found' });
  }
});

// GET: List semua keys
app.get('/api/storage', async (req, res) => {
  try {
    const files = await fs.readdir(DATA_DIR);
    const keys = files.map(f => f.replace('.json', ''));
    res.json({ keys, shared: false });
  } catch (error) {
    res.json({ keys: [], shared: false });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});