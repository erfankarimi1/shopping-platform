import mongoose from "mongoose";

const shopSchema = new mongoose.Schema({
    name : {type: String, required: true, maxlength: 50 },
    description: {type: String, maxlength: 300},
    category: {type: String, required: true},
    owner: {type: mongoose.Schema.Types.ObjectId,
            ref: "User", required: true},
    photo: {type: String},
    })
export default mongoose.model("Shop", shopSchema);