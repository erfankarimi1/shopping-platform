import Router from "express"
import passport from "passport"

export const FRONTEND_URL = process.env.FRONTEND_URL;
const router = Router();

router.get("/google",(req, res, next)=>{
    (req.session as any).returnTo = req.query.returnTo;
    next();
} , passport.authenticate("google",{scope: ["profile", "email"]}))



router.get("/google/callback", (req, res, next) => {
    if(req.query.error === "access_denied"){
        res.redirect(`${FRONTEND_URL}/?error=cancelled`); return
    }
    next()
} ,passport.authenticate("google", 
        {
            /*successRedirect: FRONTEND_URL, */

            failureRedirect: `${FRONTEND_URL}/?error=signin_failed`,
            keepSessionInfo: true,            
        } 
        
        ),(req, res) => {
        const returnTo = (req.session as any).returnTo;
        const target = returnTo && returnTo.startsWith("/") ? `${FRONTEND_URL}` + returnTo   : `${FRONTEND_URL}`;
        res.redirect(target);

        }
)

router.get("/me", (req, res) => {
    const user = req.user;
    
    if(!user){
        res.status(401).json({error: "Not signed in"})
        return;
    }
    res.status(200).json(user);
} )

router.post("/logout", (req, res, next) => {
    req.logout((err) => {
        if(err){
            next(err)
            return;
        }
        res.json({Message : "Signed Out"})
    })
})
export default router;