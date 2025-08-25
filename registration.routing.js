const express = require('express');
const router = express.Router();
const db = require('../config/db')
const bcrypt = require('bcrypt');

// Register user
router.post('/', async (req, res) => {
  const { name, last_name, gender, email, password, phoneNumber, address } = req.body;

  // Check required fields
  if (!name || !last_name || !gender || !email || !password) {
    return res.status(400).json({ message: 'Please fill all required fields' });
  }

  try {
    // Check if email already exists
    const checkSql = 'SELECT * FROM users WHERE email = ?';
    db.query(checkSql, [email], async (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Database error' });
      }

      if (results.length > 0) {
        return res.status(409).json({ message: 'User already exists' });
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert new user

      const insertSql = `
        INSERT INTO users (name, last_name, gender, email, password, phoneNumber, address,role)
        VALUES (?, ?, ?, ?, ?, ?, ?,'user')
      `;

      db.query(insertSql, [name, last_name, gender, email, hashedPassword, phoneNumber, address], (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'User registration failed', error: err });
        }

        res.status(201).json({ message: 'User registered successfully' });
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong', error });
  }
});

module.exports = router;
