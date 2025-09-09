import { Response, NextFunction } from "express"
import jwt from "jsonwebtoken";
import userModel from "../models/User";
import { ExtendRequest } from "../types/ExtendedRequest";

export const validateJWT = async (req: ExtendRequest, res: Response, next: NextFunction) => {
    try {
        const authorizationHeader = req.get("authorization");

        if (!authorizationHeader) {
            return res.status(403).json({ error: "Authorization header was not provided" });
        }

        const token = authorizationHeader.split(" ")[1];

        if (!token) {
            return res.status(403).json({ error: "Bearer token not found" });
        }

        const jwtSecret = process.env.JWT_SECRET || "fallback-secret-key";
        
        jwt.verify(token, jwtSecret, async (err, payload) => {
            if (err) {
                return res.status(403).json({ error: "Invalid token" });
            }

            if (!payload) {
                return res.status(403).json({ error: "Invalid token payload" });
            }

            const userPayload = payload as { email: string, firstName: string, lastName: string };

            try {
                // Fetch user from database based on the payload
                const user = await userModel.findOne({ email: userPayload.email });
                
                if (!user) {
                    return res.status(403).json({ error: "User not found" });
                }
                
                req.user = user;
                next();
            } catch (dbError) {
                console.error("Database error in JWT validation:", dbError);
                return res.status(500).json({ error: "Internal server error" });
            }
        });
    } catch (error) {
        console.error("JWT validation error:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};