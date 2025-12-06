const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const authSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile: { type: String, required: true },
  birthDate: { type: String, required: true },
  gender: { type: String, required: true, enum: ['male', 'female', 'other'] },
  userType: { type: String, required: true, enum: ['customer', 'worker'], default: 'customer' }
}, { timestamps: true });

// Hash password before saving
authSchema.pre('save', async function(next) {
  try {
    if (!this.isModified('password')) return next();
    console.log('Hashing password for user:', this.email);
    this.password = await bcrypt.hash(this.password, 12);
    console.log('Password hashed successfully');
    next();
  } catch (error) {
    console.error('Password hashing error:', error);
    next(error);
  }
});

// Compare password method
authSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Auth', authSchema);