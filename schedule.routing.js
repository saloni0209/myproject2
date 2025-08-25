const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 🔹 GET all class schedules with trainer name
router.get('/', (req, res) => {
  const sql = `
    SELECT cs.schedule_id, cs.class_name, t.name AS instructor,
           cs.start_time, cs.end_time, cs.day, cs.created_at
    FROM class_schedule cs
    JOIN trainers t ON cs.instructor = t.trainer_id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// 🔹 GET class schedule by ID
router.get('/:id', (req, res) => {
  const sql = `
    SELECT cs.schedule_id, cs.class_name, t.name AS instructor,
           cs.start_time, cs.end_time, cs.day, cs.created_at
    FROM class_schedule cs
    JOIN trainers t ON cs.instructor = t.trainer_id
    WHERE cs.schedule_id = ?
  `;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Class schedule not found' });
    res.json(result[0]);
  });
});

// 🔹 CREATE new class schedule (with trainer name from frontend)
router.post('/', (req, res) => {
  const { class_name, instructor, start_time, end_time, day } = req.body;

  if (!class_name || !instructor || !start_time || !end_time || !day) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const findTrainerSql = `SELECT trainer_id FROM trainers WHERE name = ?`;

  db.query(findTrainerSql, [instructor], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error finding trainer' });
    if (result.length === 0) return res.status(404).json({ message: 'Trainer not found' });

    const trainer_id = result[0].trainer_id;

    const insertSql = `
      INSERT INTO class_schedule (class_name, instructor, start_time, end_time, day, created_at)
      VALUES (?, ?, ?, ?, ?, NOW())
    `;
    db.query(insertSql, [class_name, trainer_id, start_time, end_time, day], (err, result) => {
      if (err) return res.status(500).json({ error: 'Error inserting schedule' });

      res.status(201).json({
        schedule_id: result.insertId,
        class_name,
        instructor, // sending trainer name
        start_time,
        end_time,
        day
      });
    });
  });
});

// 🔹 UPDATE class schedule (with trainer name from frontend)
router.put('/:id', (req, res) => {
  const { class_name, instructor, start_time, end_time, day } = req.body;

  if (!class_name || !instructor || !start_time || !end_time || !day) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const findTrainerSql = `SELECT trainer_id FROM trainers WHERE name = ?`;

  db.query(findTrainerSql, [instructor], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error finding trainer' });
    if (result.length === 0) return res.status(404).json({ message: 'Trainer not found' });

    const trainer_id = result[0].trainer_id;

    const updateSql = `
      UPDATE class_schedule
      SET class_name = ?, instructor = ?, start_time = ?, end_time = ?, day = ?
      WHERE schedule_id = ?
    `;
    db.query(updateSql, [class_name, trainer_id, start_time, end_time, day, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ error: 'Error updating schedule' });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Class schedule not found' });

      res.json({ message: 'Class schedule updated' });
    });
  });
});

// 🔹 DELETE class schedule
router.delete('/:id', (req, res) => {
  const sql = `DELETE FROM class_schedule WHERE schedule_id = ?`;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Error deleting schedule' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Class schedule not found' });

    res.json({ message: 'Class schedule deleted' });
  });
});

module.exports = router;
