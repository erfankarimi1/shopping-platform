import { profile } from "node:console";
import { access } from "node:fs";
import User from "../models/User.js";
import passport, { type Profile } from "passport";
import { Strategy as GoogleStrategy, type VerifyCallback } from "passport-google-oauth20";

passport.use(
    new GoogleStrategy({
       clientID: process.env.GOOGLE_CLIENT_ID as string,
       clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
       callbackURL: "http://localhost:3001/auth/google/callback"

    },
     async ( accessToken: string, refreshToken: string , profile: Profile, done:VerifyCallback) => {
            // we gonna find and create user here, later
        const existingUser = await User.findOne({
                googleId: profile.id
            })
        }
    ))

)

