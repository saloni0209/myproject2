const express = require('express');
const db = require('../config/db'); // adjust if your db file path is different
const router = express.Router();

// 1️⃣ Route to fetch class name and amount by charge_id
router.get('/class-details/:id', (req, res) => {
  const sql = `
    SELECT cs.class_name, cc.price
    FROM class_schedule cs
    JOIN class_charges cc ON cs.schedule_id = cc.class_id
    WHERE cc.charge_id = ?
  `;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Class not found' });
    res.json(result[0]);
  });
});

// 2️⃣ Payment insert route
router.post('/', (req, res) => {
  const { name, last_name, class_name, method, amount } = req.body;
  if (!name || !last_name || !class_name || !method || !amount) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // 1️⃣ Query to fetch user_id based on name and last_name
  const userQuery = `SELECT user_id FROM users WHERE name = ? AND last_name = ? LIMIT 1`;
  db.query(userQuery, [name, last_name], (err, userResult) => {
    if (err) {
      console.error('Error fetching user:', err);
      return res.status(500).json({ message: 'Error fetching user details' });
    }

    if (userResult.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userId = userResult[0].user_id;

    // 2️⃣ Query to fetch class_id based on class_name
    const classQuery = `SELECT cc.charge_id FROM class_charges cc JOIN class_schedule cs ON cc.class_id = cs.schedule_id WHERE cs.class_name = ? LIMIT 1`;
    db.query(classQuery, [class_name], (err, classResult) => {
      if (err) {
        console.error('Error fetching class:', err);
        return res.status(500).json({ message: 'Error fetching class details' });
      }

      if (classResult.length === 0) {
        return res.status(404).json({ message: 'Class not found' });
      }

      const classId = classResult[0].charge_id;

      // 3️⃣ Insert payment into payment_mode table with user_id and class_id
      const sql = `INSERT INTO payment_mode (user_id, class_id, method, amount) VALUES (?, ?, ?, ?)`;
      db.query(sql, [userId, classId, method, amount], (err, result) => {
        if (err) {
          console.error('Payment insert error:', err);
          return res.status(500).json({ message: 'Failed to insert payment' });
        }
        res.status(200).json({ message: 'Payment successful', data: { payment_id: result.insertId } });
      });
    });
  });
});

module.exports = router;
