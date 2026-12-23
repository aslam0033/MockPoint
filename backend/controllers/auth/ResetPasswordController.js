
import User from "../../models/User.js";
import bcrypt from "bcryptjs";

const resetPasswordController = async (req, res) => {
    try {
        let { email, newPassword, confirmPassword } = req.body;

        // 1. Check required fields
        if (!email || !newPassword || !confirmPassword) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }

        // 2. Validate input types
        if (
            typeof email !== "string" ||
            typeof newPassword !== "string" ||
            typeof confirmPassword !== "string"
        ) {
            return res.status(400).json({
                error: "Invalid input"
            });
        }

        // 3. Normalize email
        email = email.trim().toLowerCase();

        // 4. Validate password length
        if (newPassword.length < 8) {
            return res.status(400).json({
                error: "Password must contain at least 8 characters"
            });
        }

        // 5. Check whether passwords match
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                error: "Passwords do not match"
            });
        }

        // 6. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        // 7. Check OTP verification status
        if (!user.isVerified) {
            return res.status(403).json({
                error: "Please verify your OTP first"
            });
        }

        // 8. Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // 9. Update password
        user.password = hashedPassword;

        // 10. Clear reset verification data
        user.otpHash = null;
        user.otpExpiresAt = null;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully"
        });

    } catch (error) {
        console.error("Reset Password Error:", error);

        return res.status(500).json({
            error: "Something went wrong while resetting password"
        });
    }
};

export default resetPasswordController;
