import type { Request, Response, NextFunction } from "express";

export default function requireSeller(req: Request, res: Response, next: NextFunction){
    const user = req.user as {role: string};
    if(!user){
        res.status(401).json({error: "Not signed in"})
        return;
    }
    if(user.role  !== "seller"){
        res.status(403).json({error : "Only sellers can do this"})
        return;
    }
    next();
}