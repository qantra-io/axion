const express = require('express');
const Joi = require('joi');
const Classroom = require('../models/Classroom');

const router = express.Router();

// Validation Schema
const classroomSchema = Joi.object({
    school: Joi.string().required(),
    name: Joi.string().required(),
    capacity: Joi.number().required(),
});

// Create Classroom
router.post('/', async (req, res) => {
    try {
        await classroomSchema.validateAsync(req.body);
        const classroom = await Classroom.create(req.body);
        res.status(201).json(classroom);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get Classrooms
router.get('/', async (req, res) => {
    try {
        const classrooms = await Classroom.find();
        res.json(classrooms);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
