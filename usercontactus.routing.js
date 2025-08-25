const express = require('express');
const router = express.Router();
const db = require('../config/db');

// POST a new contact message
router.post('/', (req, res) => {
  const { name, email, phone, message } = req.body;

  // Input validation (optional, lekin recommended)
  if (!name || !email || !phone || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const sql = `INSERT INTO contact_us (name, email, phone, message) VALUES (?, ?, ?, ?)`;

  db.query(sql, [name, email, phone, message], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: 'Failed to add contact message' });
    }
    res.status(201).json({ message: 'Contact message added successfully', id: result.insertId });
  });
});

module.exports = router;
