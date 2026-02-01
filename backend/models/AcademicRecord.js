const mongoose = require("mongoose");

const AcademicRecordSchema = new mongoose.Schema({
  studentId: {           
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  encryptedData: {
    iv: String,
    content: String,
  },

  signature: {
    type: String,
    required: true,
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("AcademicRecord", AcademicRecordSchema);
