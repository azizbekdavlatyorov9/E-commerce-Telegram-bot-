const mongoose = require("mongoose")

const ORDER_STATUSES = [
    "Yangi",
    'Tasdiqlandi',
    'Dastavkachiga biriktirildi',
    "Yo'lda",
    "Yetkazildi",
    "Bekor qilindi"
];

const orderItemSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
    },
    { _id: false }
)
const orderLocationSchema = new mongoose.Schema(
    {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
        address: { type: String, trim: true, default: null },
    },
    { _id: false }
);

const orderSchema = new mongoose.Schema(
    {
        orderNumber: { type: Number, unique: true, index: true },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        courierId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Courier',
            default: null,
            index: true,
        },
        items: {
            type: [orderItemSchema],
            required: true,
            validate: [(v) => Array.isArray(v) && v.length > 0, 'Buyurtmada kamida 1 ta mahsulot bo‘lishi kerak'],
        },
        totalPrice: { type: Number, required: true, min: 0 },
        location: { type: orderLocationSchema, required: true },
        status: {
            type: String,
            enum: ORDER_STATUSES,
            default: 'Yangi',
            index: true,
        },
        cancelReason: { type: String, trim: true, default: null },
    },
    { timestamps: true }
);

module.exports = {
    Order: mongoose.model('Order', orderSchema),
    ORDER_STATUSES,
};
