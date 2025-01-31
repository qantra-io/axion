const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');
const schoolRoutes = require('./controllers/schoolController');
const classroomRoutes = require('./controllers/classroomController');
const studentRoutes = require('./controllers/studentController');
const authRoutes = require('./controllers/authController');
const { authenticate, authorize } = require('./middleware/authMiddleware');
const mongoose =require('mongoose');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/schools', authenticate, authorize(['superadmin']), schoolRoutes);
app.use('/api/classrooms', authenticate, authorize(['superadmin', 'school_admin']), classroomRoutes);
app.use('/api/students', authenticate, authorize(['superadmin', 'school_admin']), studentRoutes);
app.use(errorHandler);

const mongoDB = mongoose.connect("mongodb://localhost:27017/",{
    useNewUrlParser:true,
    useCreateIndex:true,
    useUnifiedTopology: true
}).then(()=>console.log('DB connected'))

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`AXION API is running on port: ${PORT}`);
    });
}

// Export for testing
module.exports = app;
