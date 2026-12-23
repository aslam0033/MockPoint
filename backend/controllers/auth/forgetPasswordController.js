
import User from "../../models/User.js";
import crypto from "crypto";
import transporter from "../../config/nodemailer.js";

const forgotPasswordController = async (req, res) => {
    try {
        let { email } = req.body;

        // 1. Check whether email is provided
        if (!email) {
            return res.status(400).json({
                error: "Email is required"
            });
        }

        // 2. Validate email type
        if (typeof email !== "string") {
            return res.status(400).json({
                error: "Invalid email"
            });
        }

        // 3. Normalize email
        email = email.trim().toLowerCase();

        // 4. Find user in database
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                error: "No account found with this email"
            });
        }

        // 5. Check email verification status
        if (!user.isVerified) {
            return res.status(403).json({
                error: "Please verify your email first"
            });
        }

        // 6. Generate six-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // 7. Hash OTP
        const otpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        // 8. Set OTP expiry (10 minutes)
        const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

        // 9. Store OTP hash and expiry
        user.otpHash = otpHash;
        user.otpExpiresAt = otpExpiresAt;

        await user.save();

        // 10. Send OTP email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Password Reset OTP",
            text: `Your password reset OTP is ${otp}. It is valid for 10 minutes.`
        };

        try {
            await transporter.sendMail(mailOptions);
        } catch (mailError) {
            // Clear OTP if email sending fails
            user.resetOtpHash = undefined;
            user.resetOtpExpiresAt = undefined;

            await user.save();

            throw mailError;
        }

        // 11. Send success response
        return res.status(200).json({
            message: "Password reset OTP sent successfully"
        });

    } catch (error) {
        console.error("Forgot Password Error:", error);

        return res.status(500).json({
            error: "Something went wrong. Please try again later."
        });
    }
};

export default forgotPasswordController;