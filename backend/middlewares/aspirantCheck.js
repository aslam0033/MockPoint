import jwt from "jsonwebtoken";

const aspirantMiddleware = (req, res, next) => {
    try {

        // Check whether token exists
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                error: "Please login first"
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check user role
        if (decoded.role !== "aspirant") {
            return res.status(403).json({
                error: "Access denied. Only aspirants are allowed"
            });
        }

        // Store authenticated user information
        req.user = decoded;

        // Proceed to controller
        next();

    } catch (error) {

        return res.status(401).json({
            error: "Invalid or expired token"
        });

    }
};

export default aspirantMiddleware;