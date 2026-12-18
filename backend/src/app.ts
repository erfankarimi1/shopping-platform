import express from "express"
import "dotenv/config"
import mongoose from "mongoose";
import session from "express-session";
import passport from "passport";
import authRouter from "./routes/auth.js"
import shopRouter from "./routes/shops.js"
import productRouter from "./routes/products.js"
import Router from "express"
import "./config/passport.js"
import cors from "cors"
import { FRONTEND_URL } from "./routes/auth.js";


const isProduction = process.env.NODE_ENV === "production";
const PORT = process.env.PORT;
const app = express();
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(cors({origin: FRONTEND_URL , credentials: true}))

const router = Router();

app.use(
    session( 
       { secret: process.env.SESSION_SECRET as string,
         resave: false,
         saveUninitialized: false, 
         cookie: {secure: isProduction , sameSite: isProduction ? "none" : "lax"}
        }))

app.use(passport.initialize())
app.use(passport.session())

app.use("/auth", authRouter)
app.use(express.json());
app.use("/shops", shopRouter)
app.use("/products", productRouter)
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
