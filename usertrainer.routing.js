const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Your database connection file

// GET all trainers
router.get('/', (req, res) => {
  const query = 'SELECT trainer_id, name, bio, specialization, phone, email FROM trainers';

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching trainers:', err);
      return res.status(500).json({ error: 'Database error while fetching trainers' });
    }

    res.json(results);
  });
});

module.exports = router;
 