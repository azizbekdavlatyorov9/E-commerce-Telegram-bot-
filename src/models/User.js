const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema(
    {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
        address: { type: String, trim: true, default: null },
        updateAt: { type: Date, default: Date.now() }
    },
    { _id: false }
);

const UserSchema = new mongoose.Schema(
    {
        telegramId: {
            type: Number,
            required: true,
            unique: true,
            index: true
        },
        firstName: {
            type: String,
            trim: true,
            default: ''
        },
        lastName: {
            type: String,
            trim: true,
            default: ''
        },
        phone: {
            type: Number,
            trim: true,
            index: true,
            dafault: null
        },
        username: {
            type: String,
            trim: true,
            dafault: null
        },
        location: {
            type: locationSchema,
            default: null
        },
        isBlocked: {
            type: Boolean,
            deafult: false,
            index: true
        },
        blockedAt: {
            type: Date,
            default: null,
        },
        blockedReason: {
            type: String,
            trim: true,
            default: null,
        },
        registrationStep: {
            type: String,
            enum: ['idle', "awaiting_first_name", 'awaiting_last_name', 'awaiting_phone', 'completed'],
            default: 'idle'
        }
    },
    { timestamps: true }
)

module.exports = mongoose.model("User", userSchema)