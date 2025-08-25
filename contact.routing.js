const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all contact messages
router.get('/', (req, res) => {
  const sql = `SELECT * FROM contact_us`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

module.exports = router;
