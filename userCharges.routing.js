const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 🔹 GET all class charges with class name from class_schedule
router.get('/', (req, res) => {
  const sql = `
    SELECT 
      cc.charge_id,
      cc.class_id,
      cs.class_name,
      cc.price,
      cc.membership_discount,
      cc.created_at
    FROM class_charges cc
    JOIN class_schedule cs ON cc.class_id = cs.schedule_id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// 🔹 GET class charge by ID
router.get('/:id', (req, res) => {
  const sql = `
    SELECT 
      cc.charge_id,
      cc.class_id,
      cs.class_name,
      cc.price,
      cc.membership_discount,
      cc.created_at
    FROM class_charges cc
    JOIN class_schedule cs ON cc.class_id = cs.schedule_id
    WHERE cc.charge_id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: 'Charge not found' });
    }
    res.json(result[0]);
  });
});

module.exports = router;
