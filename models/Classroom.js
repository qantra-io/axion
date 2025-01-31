const mongoose = require('mongoose');

const ClassroomSchema = new mongoose.Schema({
    school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
    name: { type: String, required: true },
    capacity: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
});
  
module.exports = mongoose.model('Classroom', ClassroomSchema);