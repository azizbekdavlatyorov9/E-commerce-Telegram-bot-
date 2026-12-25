const mongoose = require('mongoose');

const courierSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
    },
    telegramId: {
      type: Number,
      default: null,
      unique: true,
      sparse: true,
    },
    isConnected: { type: Boolean, default: false, index: true },
    connectedAt: { type: Date, default: null },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Courier', courierSchema);