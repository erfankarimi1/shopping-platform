import passport, { type Profile } from "passport";
import { Strategy as GoogleStrategy, type VerifyCallback } from "passport-google-oauth20";
import User from "../models/User.js";
const BACKEND_URL = process.env.BACKEND_URL;

passport.use(
    new GoogleStrategy({
       clientID: process.env.GOOGLE_CLIENT_ID as string,
       clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
       callbackURL: `${BACKEND_URL}/auth/google/callback`

    },
     async ( accessToken: string, refreshToken: string , profile: Profile, done:VerifyCallback) => {
            // we gonna find and create user here, later
        const existingUser = await User.findOne({
                googleId: profile.id})
        if(existingUser){
            console.log("Welcome Back")
            return done(null, existingUser) }
        
        const createUser = await User.create({
            googleId: profile.id,
            name:profile.displayName,
            email: profile.emails?.[0]?.value as string,
            photo: profile.photos?.[0]?.value as string,
        })
        return done(null,createUser);
        
        }
     )
    )


passport.serializeUser((user: any , done)=> {
    return done(null, user.id)

})


passport.deserializeUser( async (id, done)=> {
    const user = await User.findById(id)
    return done(null, user )
})
