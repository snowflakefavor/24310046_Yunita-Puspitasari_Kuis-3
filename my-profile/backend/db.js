const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',        // Default user phpMyAdmin (XAMPP) biasanya 'root'
  password: '',        // Default password XAMPP biasanya kosong ('')
  database: 'aetheris_db', // Pastikan database ini sudah dibuat di phpMyAdmin
  port: 3306           // Port default MySQL/phpMyAdmin adalah 3306
});

module.exports = pool;