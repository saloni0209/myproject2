const express = require('express');
const router = express.Router();
const db = require('../config/db'); // adjust path as needed

router.get('/', (req, res) => {
  const sql = `
    SELECT 
      pm.payment_id,
      CONCAT(u.name, ' ', u.last_name) AS user_name,
      cs.class_name,
      pm.method,
      pm.amount,
      pm.created_at
    FROM payment_mode pm
    JOIN users u ON pm.user_id = u.user_id
    JOIN class_charges cc ON pm.class_id = cc.charge_id
    JOIN class_schedule cs ON cc.class_id = cs.schedule_id
    ORDER BY pm.created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error('Error fetching payments:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(result);
  });
});

module.exports = router;
