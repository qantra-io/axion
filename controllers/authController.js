const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// User Signup
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, role, school } = req.body;

        if (role === 'school_admin' && !school) {
            return res.status(400).json({ error: "School ID is required for school administrators." });
        }

        const user = new User({ name, email, password, role, school });
        await user.save();

        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// User Login (Returns JWT Token)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: "Invalid email or password." });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role},
            process.env.JWT_SECRET
        );

        res.json({ token });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/delete-test-user', async (req, res) => {
    try {
        const { email } = req.body;
        await User.deleteOne({ email });
        res.json({ message: "Test user deleted successfully." });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
