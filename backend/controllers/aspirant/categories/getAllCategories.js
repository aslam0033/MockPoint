
import Category from "../../../models/Category.js";

const getAllCategories = async (req, res) => {
    try {

        const categories = await Category.find({ isActive: true })
            .select("name slug description image displayOrder")
            .sort({ displayOrder: 1 });

        return res.status(200).json({
            success: true,
            message: "Categories fetched successfully",
            totalCategories: categories.length,
            categories
        });

    } catch (error) {

        console.error("Get All Categories Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

export default getAllCategories;
