const mongoose = require("mongoose")

const productSchema = new mongoose.Schema(
    {
        categoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
            index: true,
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        image: {
            type: String,
            trim: true,
            default: null,
        },
        description: {
            type: String,
            trim: true,
            default: ''
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        stockStatus: {
            type: String,
            enum: ['in_stock', 'out_of_stock'],
            default: 'in_stock',
        },
        isActive: {
            type: Boolean,
            default: true,
            index: true
        },
    },
    { timestamps: true }
)
module.exports = mongoose.model("Product, productSchema")