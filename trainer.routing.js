const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all trainers
router.get('/', (req, res) => {
  const sql = `SELECT * FROM trainers`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// GET trainer by ID
router.get('/:id', (req, res) => {
  const sql = `SELECT * FROM trainer WHERE trainer_id = ?`;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Trainer not found' });
    res.json(result[0]);
  });
});

// CREATE new trainer
router.post('/', (req, res) => {
  const { name, bio, specialization, phone, email } = req.body;

  if (!name || !bio || !specialization || !phone || !email) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = `
    INSERT INTO trainers (name, bio, specialization, phone, email)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [name, bio, specialization, phone, email], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });

    res.status(201).json({
      trainer_id: result.insertId,
      name,
      bio,
      specialization,
      phone,
      email
    });
  });
});

// UPDATE trainer
router.put('/:id', (req, res) => {
  const { name, bio, specialization, phone, email } = req.body;

  const sql = `
    UPDATE trainers
    SET name = ?, bio = ?, specialization = ?, phone = ?, email = ?
    WHERE trainer_id = ?
  `;
  db.query(sql, [name, bio, specialization, phone, email, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Trainer not found' });

    res.json({ message: 'Trainers updated' });
  });
});

// DELETE trainer
router.delete('/:id', (req, res) => {
  const sql = `DELETE FROM trainers WHERE trainer_id = ?`;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Trainer not found' });

    res.json({ message: 'Trainer deleted' });
  });
});

module.exports = router;
