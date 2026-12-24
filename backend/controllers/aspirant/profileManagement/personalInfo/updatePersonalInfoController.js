
import Aspirant from "../../../../models/Aspirant.js";

const updatePersonalInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can update personal information"
      });
    }

    const allowedFields = [
      "fullName",
      "profilePicture",
      "phone",
      "dateOfBirth",
      "city",
      "state",
      "country",
      "bio"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[`personalInfo.${field}`] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid fields provided"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      {
        userId: req.user.id,
        "personalInfo.fullName": { $exists: true }
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!aspirant) {
      return res.status(404).json({
        error: "Personal information not found"
      });
    }

    return res.status(200).json({
      message: "Personal information updated successfully",
      personalInfo: aspirant.personalInfo
    });

  } catch (error) {
    console.error("Update Personal Info Error:", error);

    return res.status(500).json({
      error: "Failed to update personal information"
    });
  }
};

export default updatePersonalInfo;
