const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  studentId: {
    type: Number,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  contact: {
    type: String,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);