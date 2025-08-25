const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const db = require("../config/db"); // DB connection file

router.post('/', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
    }

    const query = `
        SELECT user_id, name, last_name, email, password, role
        FROM users
        WHERE email = ?
    `;

    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Login Error:', err);
            return res.status(500).json({ message: 'Server error' });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = results[0];

        // If user is an admin, compare plaintext password
        if (user.role === 'admin') {
            if (user.password !== password) { // Plaintext comparison for admin
                return res.status(401).json({ message: 'Invalid email or password' });
            }
        } else { 
            // If user is a regular user, compare hashed password using bcrypt
            bcrypt.compare(password, user.password, (err, isMatch) => {
                if (err) {
                    console.error('Bcrypt Error:', err);
                    return res.status(500).json({ message: 'Server error' });
                }

                if (!isMatch) {
                    return res.status(401).json({ message: 'Invalid email or password' });
                }
            });
        }

        const fullName = `${user.name} ${user.last_name}`;
        const userData = {
            user_id: user.user_id,
            name: fullName,
            email: user.email,
            role: user.role
        };

        // Send panel name in response (admin/user)
        return res.status(200).json({
            message: 'Login successful',
            panel: user.role === 'admin' ? 'admin' : 'user',
            user: userData
        });
    });
});

module.exports = router;
