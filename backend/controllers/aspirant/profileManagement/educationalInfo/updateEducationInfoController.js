
import Aspirant from "../../../../models/Aspirant.js";

const updateEducationInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can update education information"
      });
    }

    const allowedFields = [
      "highestQualification",
      "institution",
      "course",
      "specialization",
      "graduationYear",
      "educationStatus"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[`educationInfo.${field}`] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid fields provided for update"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      {
        userId: req.user.id,
        "educationInfo.highestQualification": { $exists: true }
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!aspirant) {
      return res.status(404).json({
        error: "Education information not found"
      });
    }

    return res.status(200).json({
      message: "Education information updated successfully",
      educationInfo: aspirant.educationInfo
    });

  } catch (error) {
    console.error("Update Education Info Error:", error);

    return res.status(500).json({
      error: "Failed to update education information"
    });
  }
};

export default updateEducationInfo;
