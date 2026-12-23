import User from "../../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const loginController = async (req, res) => {
    try {
        let { email, password } = req.body;

        // 1. Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        // 2. Validate input types
        if (
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                error: "Invalid input"
            });
        }

        // 3. Normalize email
        email = email.trim().toLowerCase();

        // 4. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: "Please enter a valid email"
            });
        }

        // 5. Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // 6. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        // 7. Check email verification
        if (!user.isVerified) {
            return res.status(403).json({
                error: "Please verify your email before logging in"
            });
        }

        // 8. Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        // 9. Generate JWT access token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        // 10. Send successful response
        return res.status(200).json({
            message: "Login successful",
            token,
            role: user.role
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            error: "Something went wrong during login"
        });
    }
};

export default loginController;