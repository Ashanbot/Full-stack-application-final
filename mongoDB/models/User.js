const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  birthDate: String,
  gender: String,
  image: String, // S3 URL
  imageKey: String // S3 Key for deletion
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);