
import mongoose from "mongoose";

const topicItemSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    slug: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    isActive: {
        type: Boolean,
        default: true
    },

    displayOrder: {
        type: Number,
        default: 0
    }

});

const topicSchema = new mongoose.Schema({

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
        unique: true
    },

    topics: {
        type: [topicItemSchema],
        default: []
    }

}, { timestamps: true });

const Topic = mongoose.model("Topic", topicSchema);

export default Topic;
