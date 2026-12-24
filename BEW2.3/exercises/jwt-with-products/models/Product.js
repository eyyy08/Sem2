const { Schema, model } = require("mongoose")

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: String,
    price: {
        type: Number,
        required: true,
        validate: {
            validator: value => value > 0,
            message: "Price must be a positive number"
        }
    },
    category: String,
    inStock: {
        type: Boolean,
        default: true
    },
    imageUrl: String
})

const Product = model("Product", productSchema)
module.exports = Product