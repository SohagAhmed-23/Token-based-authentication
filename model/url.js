const mongoose = require('mongoose');
const { Schema } = mongoose;

const urlSchema = new Schema({
  originalUrl: { 
    type: String, 
    required: true 
  },
  shortUrl: { 
    type: String, 
    required: true, 
    unique: true 
  },
  visitHistory: [
    {
      timestamp: { type: Date, default: Date.now },
      ip: String,
      userAgent: String
    }
  ]
}, { timestamps: true });

urlSchema.index({ createdAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 });
const Url = mongoose.model('Url', urlSchema);

module.exports = Url;
