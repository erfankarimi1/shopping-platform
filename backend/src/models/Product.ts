import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name : {type: String, required: true, maxlength: 100 },
    description: {type: String, maxlength: 400},
    category: {type: String, required: true},
    shop: {type: mongoose.Schema.Types.ObjectId,
            ref: "Shop", required: true},
    photo: {type: String},
    price: {type: Number, required: true, min: 0.01},
    stock: {type: Number, required: true, min: 0},
    colors: {type: [String]},
    sizes: {type: [String]},
    
    })
export default mongoose.model("Product", productSchema);