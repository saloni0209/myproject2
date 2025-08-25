const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all class charges with class name
router.get('/', (req, res) => {
  const sql = `
    SELECT cc.charge_id, cs.class_name, cc.price, cc.membership_discount, cc.created_at
    FROM class_charges cc
    JOIN class_schedule cs ON cc.class_id = cs.schedule_id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// GET class charge by ID with class name
router.get('/:id', (req, res) => {
  const sql = `
    SELECT cc.charge_id, cs.class_name, cc.price, cc.membership_discount, cc.created_at
    FROM class_charges cc
    JOIN class_schedule cs ON cc.class_id = cs.schedule_id
    WHERE cc.charge_id = ?
  `;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Charge not found' });
    res.json(result[0]);
  });
});

// CREATE new class charge using class_name
router.post('/', (req, res) => {
  const { class_name, price, membership_discount } = req.body;

  if (!class_name || price == null || membership_discount == null) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sqlClass = 'SELECT schedule_id FROM class_schedule WHERE class_name = ?';
  db.query(sqlClass, [class_name], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Class not found' });

    const class_id = result[0].schedule_id;

    const sqlCharge = `
      INSERT INTO class_charges (class_id, price, membership_discount)
      VALUES (?, ?, ?)
    `;
    db.query(sqlCharge, [class_id, price, membership_discount], (err, result) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.status(201).json({
        charge_id: result.insertId,
        class_name,
        price,
        membership_discount
      });
    });
  });
});

// UPDATE class charge using class_name
router.put('/:id', (req, res) => {
  const { class_name, price, membership_discount } = req.body;

  if (!class_name || price == null || membership_discount == null) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sqlClass = 'SELECT schedule_id FROM class_schedule WHERE class_name = ?';
  db.query(sqlClass, [class_name], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Class not found' });

    const class_id = result[0].schedule_id;

    const sqlCharge = `
      UPDATE class_charges
      SET class_id = ?, price = ?, membership_discount = ?
      WHERE charge_id = ?
    `;
    db.query(sqlCharge, [class_id, price, membership_discount, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Charge not found' });
      res.json({ message: 'Charge updated' });
    });
  });
});

// DELETE class charge
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM class_charges WHERE charge_id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Charge not found' });
    res.json({ message: 'Charge deleted' });
  });
});

module.exports = router;
