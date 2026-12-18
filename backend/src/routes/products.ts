
import Shop from "../models/Shop.js";
import Product  from "../models/Product.js";
import requireSeller from "../middleware/requireSeller.js";
import { Router } from "express";

const router = Router();

router.post("/", requireSeller ,async (req, res) => {
    const {name, description, category, price, stock, colors, sizes} = req.body;
    if(name === ""){
        res.status(400).json({error: "Please write a Product name"})
        return;
    }
    if(name.length > 100){
        res.status(400).json({error: "The Product name must be 100 characters or fewer"})
        return;
    }
    if(category === ""){
        res.status(400).json({error: "Please choose a Category"})
        return;
    }
    if(description && description.length > 400){
        res.status(400).json({error: "The Description must be 400 characters or fewer"})
        return;
    }
    if(description === ""){
        res.status(400).json({error: "Please write a Product Description"})
        return;
    }
    if(Number (price) < 0.01){
        res.status(400).json({error: "The price must be greater than 0"})
        return;
    }
    if(Number(stock) < 0){
        res.status(400).json({error: "The stock cannot be negative"})
        return;

    }
    if(!colors || colors.length === 0){
        res.status(400).json({error: "Please select at least one color"})
        return;
    }
    // change: removed the "at least one size" check, sizes are optional now (the schema already allows an empty array)
    try{
        const user  = req.user as {_id: string};
        const shop = await Shop.findOne({owner: user._id})
        if(!shop){
        return res.status(400).json({ error: "You need to create a shop first"})
        }
        const product = await Product.create({shop: shop._id, name, description, category, price: Number(price), stock: Number(stock), colors, sizes})
        res.status(201).json(product);
    }
    catch{
        res.status(500).json({error: "Could not add your product to the shop please try again"})
    }

})
router.get("/", async (req, res) => {
    try{
        const products = await Product.find();
        res.json(products);
    }
    catch{
        res.status(500).json({error: "Could not load products"})
    }
})
export default router;
