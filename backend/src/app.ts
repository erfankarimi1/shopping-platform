import express from "express"
import "dotenv/config"
import mongoose from "mongoose";

const PORT = process.env.PORT;

const app = express();

app.get("/health", (req,res) => {
    res.json({ status: "ok"})
});
async function start(){
    
await mongoose.connect(process.env.MONGODB_URI as string)

app.listen(PORT , () => {
    console.log(`Server is running on ${PORT} `);
});
}
start();
