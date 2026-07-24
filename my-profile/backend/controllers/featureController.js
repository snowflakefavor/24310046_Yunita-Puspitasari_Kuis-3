const pool = require('../db');

// 1. CREATE - Menambah fitur baru
const createFeature = async (req, res) => {
  try {
    const { title, description } = req.body;
    const [result] = await pool.query(
      'INSERT INTO features (title, description) VALUES (?, ?)',
      [title, description]
    );
    res.status(201).json({
      message: 'Fitur berhasil ditambahkan',
      data: { id: result.insertId, title, description }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// 2. READ - Mengambil semua data fitur
const getAllFeatures = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM features ORDER BY id ASC');
    res.status(200).json({
      message: 'Berhasil mengambil semua data fitur',
      total: rows.length,
      data: rows
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// 2b. READ - Mengambil fitur berdasarkan ID
const cairFeatureById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM features WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Fitur tidak ditemukan' });
    }
    
    res.status(200).json({
      message: 'Fitur ditemukan',
      data: rows[0]
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// 3. UPDATE - Memperbarui data fitur
const updateFeature = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    
    const [result] = await pool.query(
      'UPDATE features SET title = ?, description = ? WHERE id = ?',
      [title, description, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Fitur tidak ditemukan untuk diperbarui' });
    }

    res.status(200).json({
      message: 'Fitur berhasil diperbarui',
      data: { id, title, description }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

// 4. DELETE - Menghapus fitur
const deleteFeature = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM features WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Fitur tidak ditemukan untuk dihapus' });
    }

    res.status(200).json({
      message: 'Fitur berhasil dihapus'
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createFeature,
  getAllFeatures,
  cairFeatureById,
  updateFeature,
  deleteFeature
};