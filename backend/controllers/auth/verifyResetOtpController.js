
import User from "../../models/User.js";
import crypto from "crypto";

const verifyResetOTPController = async (req, res) => {
    try {
        let { email, otp } = req.body;

        // 1. Check required fields
        if (!email || !otp) {
            return res.status(400).json({
                error: "Email and OTP are required"
            });
        }

        // 2. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        // 3. Check whether OTP exists
        if (!user.otpHash || !user.otpExpiresAt) {
            return res.status(400).json({
                error: "No valid OTP found. Please request a new OTP"
            });
        }

        // 4. Check OTP expiry
        if (user.otpExpiresAt <= new Date()) {
            return res.status(400).json({
                error: "OTP has expired. Please request a new OTP"
            });
        }

        // 5. Hash received OTP
        const enteredOtpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        // 6. Compare OTP hashes
        if (enteredOtpHash !== user.otpHash) {
            return res.status(400).json({
                error: "Incorrect OTP"
            });
        }

        user.otpHash=undefined;
        user.otpExpiresAt=undefined;
        await user.save();

        // 7. OTP successfully verified
        return res.status(200).json({
            message: "OTP verified successfully. You can reset your password."
        });

    } catch (error) {
        console.error("Verify Reset OTP Error:", error);

        return res.status(500).json({
            error: "Something went wrong during OTP verification"
        });
    }
};

export default verifyResetOTPController;