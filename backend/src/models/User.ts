import mongoose from "mongoose";

 const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    googleId: {type: String, required: true, unique:true},
    email: {type: String, required: true},
    role: {type: String, enum:["buyer","seller"], default:"buyer"},
    photo:{type: String}
})

export default mongoose.model("User",userSchema)
