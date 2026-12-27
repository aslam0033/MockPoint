import mongoose from "mongoose";
import Category from "../../../models/Category.js";

const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate category ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        // Find category
        const category = await Category.findOne({
            _id: id,
            isActive: true
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Category fetched successfully",
            category
        });

    } catch (error) {
        console.error("Get Category By ID Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export default getCategoryById;