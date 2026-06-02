const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    largeQty: {
        type: Number,
        default: 0
    },

    mediumQty: {
        type: Number,
        default: 0
    },

    smallQty: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Product",
    productSchema
);