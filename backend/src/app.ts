import express from "express"
import "dotenv/config"
import mongoose from "mongoose";
import session from "express-session";
import passport from "passport";
import authRouter from "./routes/auth.js"
import Router from "express"
import "./config/passport.js"
import cors from "cors"
import { FRONTEND_URL } from "./routes/auth.js";



const PORT = process.env.PORT;
const app = express();
app.disable("x-powered-by");
app.use(cors({origin: FRONTEND_URL , credentials: true}))

const router = Router();

app.use(
    session( 
       { secret: process.env.SESSION_SECRET as string,
         resave: false,
         saveUninitialized: false 
        }))

app.use(passport.initialize())
app.use(passport.session())

app.use("/auth", authRouter)

app.get("/health", (req,res) => {
    res.json({ status: "ok"})
});
async function start(){
    
await mongoose.connect(process.env.MONGODB_URI as string)

app.listen(PORT , () => {
    console.log(`Server is running on ${PORT} `);
});
}


start().catch((err) => {
    console.error("Filed to start", err)
    process.exit(1);
});
