import User from "../../models/User.js";
import crypto from "crypto";

const verifyOTPController = async (req, res) => {

    try {
        // 1. Extract email and OTP
        let { email, otp } = req.body;

        // 2. Check required fields
        if (!email || !otp) {
            return res.status(400).json({
                error: "Email and OTP are required"
            });
        }

        // 3. Normalize email
        if (typeof email !== "string") {
            return res.status(400).json({
                error: "Invalid email"
            });
        }

        email = email.trim().toLowerCase();

        // 4. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: "Please enter a valid email"
            });
        }

        // 5. Validate OTP format
        if (typeof otp !== "string" || !/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                error: "OTP must contain exactly six digits"
            });
        }

        // 6. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                error: "User is not registered"
            });
        }

        // 7. Check verification status
        if (user.isVerified) {
            return res.status(400).json({
                error: "Email is already verified"
            });
        }

        // 8. Check OTP availability
        if (!user.otpHash || !user.otpExpiresAt) {
            return res.status(400).json({
                error: "No active OTP found. Please request a new OTP"
            });
        }

        // 9. Check OTP expiration
        if (user.otpExpiresAt <= new Date()) {
            return res.status(400).json({
                error: "OTP has expired. Please request a new OTP"
            });
        }

        // 10. Hash entered OTP
        const enteredOtpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        // 11. Compare OTP hashes
        if (enteredOtpHash !== user.otpHash) {
            return res.status(400).json({
                error: "Invalid OTP",
            });
        }

        // 13. Verify user
        user.isVerified = true;

        // 14. Remove OTP details
        user.otpHash = undefined;
        user.otpExpiresAt = undefined;

        await user.save();

        // 15. Send success response
        return res.status(200).json({
            message: "Email verified successfully. Please login."
        });

    } catch (error) {

        console.log("OTP Verification Error:", error);

        return res.status(500).json({
            error: "Something went wrong during OTP verification"
        });
    }
};

export default verifyOTPController;