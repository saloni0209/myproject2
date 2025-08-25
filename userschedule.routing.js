const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all class schedules with trainer name
router.get('/', (req, res) => {
  const sql = `
    SELECT 
      cs.schedule_id,
      cs.class_name,
      cs.start_time,
      cs.end_time,
      cs.day,
      cs.created_at,
      t.name AS instructor_name
    FROM 
      class_schedule cs
    JOIN 
      trainers t ON cs.instructor = t.trainer_id
    ORDER BY cs.day, cs.start_time
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('DB Error:', err.message);
      return res.status(500).json({ error: 'Database error', details: err.message });
    }

    res.status(200).json(results);
  });
});

module.exports = router;
