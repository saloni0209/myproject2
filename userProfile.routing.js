// backend/routes/profile.js
const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // DB connection
const authenticateToken = require('../middleware/auth');

// GET profile of logged-in user
router.get('/', authenticateToken, async (req, res) => {
  const userId = req.user.user_id;

  try {
    // Get user basic info
    const [userRows] = await pool.query('SELECT user_id, name, last_name, email FROM users WHERE user_id = ?', [userId]);

    // Get user's attended classes
    const [classRows] = await pool.query(`
      SELECT cs.class_date, cc.class_name, cc.amount
      FROM payment_mode pm
      JOIN class_schedule cs ON pm.class_id = cs.class_id
      JOIN class_charges cc ON cs.charge_id = cc.charge_id
      WHERE pm.user_id = ?
    `, [userId]);

    res.json({
      user: userRows[0],
      classes: classRows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
