const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
  Username: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: [
    {
    type: String, 
    required: true 
    }
  ]
}, { timestamps: true });

userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 });

const User = mongoose.model('User', userSchema);

module.exports = User;
