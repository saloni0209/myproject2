const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Example GET route
router.get('/', (req, res) => {
  db.query('SELECT * FROM attendance', (err, results) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(results);
  });
});

module.exports = router;
