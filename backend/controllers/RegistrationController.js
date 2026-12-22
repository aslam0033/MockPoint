
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import transporter from "../config/nodemailer.js";

const registrationController = async (req, res) => {

    try {
        // Extract registration details
        let { email, password, role } = req.body;

        const allowedRoles = ["aspirant", "supervisor", "freelancer"];

        const regEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // 1. Check required fields
        if (!email || !password || !role) {
            return res.status(400).json({
                error: "Each field is required"
            });
        }

        // Normalize email
        email = email.trim().toLowerCase();

        // 2. Validate email
        if (!regEmail.test(email)) {
            return res.status(400).json({
                error: "Please enter a valid email"
            });
        }

        // 3. Validate password
        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                error: "Password should contain at least 8 characters"
            });
        }

        // 4. Validate role
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                error: "Please enter a valid role"
            });
        }

        // 5. Check whether email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                error: "Email is already registered"
            });
        }

        // 6. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 7. Generate six-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP before storing it
        const otpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        // OTP expiration time (10 minutes)
        const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

        // 8. Create unverified user
        const newUser = new User({
            email,
            password: hashedPassword,
            role,
            isVerified: false,
            otpHash,
            otpExpiresAt
        });

        await newUser.save();

        // 9. Send OTP email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Email Verification OTP",
            text: `Your verification OTP is ${otp}. It is valid for 10 minutes.`
        };

        await transporter.sendMail(mailOptions);

        // 10. Send success response
        res.status(201).json({
            message: "Registration successful. Please verify your email using the OTP sent to your email address."
        });

        

    } catch (error) {

        console.log("Registration Error:", error);

        return res.status(500).json({
            error: "Something went wrong during registration"
        });
    }
};

export default registrationController;
