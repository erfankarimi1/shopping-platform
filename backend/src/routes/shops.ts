import Shop from "../models/Shop.js";
import requireSeller from "../middleware/requireSeller.js";
import { Router } from "express";

const router = Router();

router.post("/", requireSeller ,async (req, res) => {
    const {name, description, category} = req.body;
    if(name === ""){
        res.status(400).json({error: "Please write a Shop name"})
        return;
    }
    if(name.length > 50){
        res.status(400).json({error: "The shop name must be 50 characters or fewer"})
        return;
    }
    if(category === ""){
        res.status(400).json({error: "Please choose a Category"})
        return;
    }
    if(description && description.length > 300){
        res.status(400).json({error: "The Description must be 300 characters or fewer"})
        return;
    }
    try{
        const user  = req.user as {_id: string};
        const existingShop = await Shop.findOne({owner: user._id})
        if(existingShop){
        return res.status(409).json({ error: "You already have a Shop assigned to this User"})
        }
        const shop = await Shop.create({owner: user._id, name, description, category})
        res.status(201).json(shop);
    }
    catch{
        res.status(500).json({error: "Could not create your Shop please try again"})
    }

})
export default router;
