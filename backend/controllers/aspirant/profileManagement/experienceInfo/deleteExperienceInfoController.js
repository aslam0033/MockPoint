
import mongoose from "mongoose";
import Aspirant from "../../../../models/Aspirant.js";

const deleteExperienceInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can delete experience information"
      });
    }

    const { field, entryId } = req.body;

    const allowedFields = [
      "workExperience",
      "internships"
    ];

    if (
      !allowedFields.includes(field) ||
      !mongoose.Types.ObjectId.isValid(entryId)
    ) {
      return res.status(400).json({
        error: "Please provide a valid field and entry ID"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id,
      "experienceInfo.experienceLevel": { $exists: true }
    });

    if (!aspirant) {
      return res.status(404).json({
        error: "Experience information not found"
      });
    }

    const experienceArray = aspirant.experienceInfo[field];

    const entryExists = experienceArray.some(
      item => item._id.toString() === entryId
    );

    if (!entryExists) {
      return res.status(404).json({
        error: "Experience entry not found"
      });
    }

    // Remove only the selected entry
    aspirant.experienceInfo[field].pull(entryId);

    await aspirant.save();

    return res.status(200).json({
      message: "Experience entry deleted successfully",
      experienceInfo: aspirant.experienceInfo
    });

  } catch (error) {
    console.error("Delete Experience Info Error:", error);

    return res.status(500).json({
      error: "Failed to delete experience entry"
    });
  }
};

export default deleteExperienceInfo;
