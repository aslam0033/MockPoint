import mongoose from "mongoose";
import Category from "../../../models/Category.js";
import Topic from "../../../models/Topic.js";

const getTopicsByCategory = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate category ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        // Check whether category exists and is active
        const category = await Category.findOne({
            _id: id,
            isActive: true
        }).select("name slug");

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        // Find topics belonging to this category
        const topicDocument = await Topic.findOne({
            categoryId: id
        });

        // Return only active topics
        console.log(topicDocument?.topics)
        const topics = topicDocument
            ? topicDocument.topics
                .filter(topic => topic.isActive)
                .sort((a, b) => a.displayOrder - b.displayOrder)
            : [];

        return res.status(200).json({
            success: true,
            message: "Topics fetched successfully",
            category,
            totalTopics: topics.length,
            topics
        });

    } catch (error) {
        console.error("Get Topics By Category Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export default getTopicsByCategory;