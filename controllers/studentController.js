const express = require('express');
const Joi = require('joi');
const Student = require('../models/Student');

const router = express.Router();

// Validation Schema
const studentSchema = Joi.object({
    classroom: Joi.string().required(),
    name: Joi.string().required(),
    age: Joi.number().required(),
});

// Create Student
router.post('/students', async (req, res) => {
    try {
        await studentSchema.validateAsync(req.body);
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get Students
router.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;