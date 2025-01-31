const express = require('express');
const Joi = require('joi');
const School = require('../models/School');

const router = express.Router();

// Validation Schema
const schoolSchema = Joi.object({
    name: Joi.string().required(),
    address: Joi.string().required(),
});

// Create School
router.post('/', async (req, res) => {
    try {

        if (!req.user || req.user.role !== "superadmin") {
            return res.status(403).json({ error: "Access denied. Superadmin role required." });
        }

        await schoolSchema.validateAsync(req.body);
        const school = await School.create(req.body);
        res.status(201).json(school);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get Schools
router.get('/', async (req, res) => {
    try {
        const schools = await School.find();
        res.json(schools);
    } catch (err) {
        console.error("Error fetching schools:", err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
