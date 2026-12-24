
import Aspirant from "../../../../models/Aspirant.js";

const updateExperienceInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can update experience information"
      });
    }

    const allowedFields = [
      "experienceLevel",
      "totalExperience",
      "workExperience",
      "internships"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] === undefined) continue;

      const value = req.body[field];

      if (field === "experienceLevel") {
        if (!["Fresher", "Experienced"].includes(value)) {
          return res.status(400).json({
            error: "Invalid experience level"
          });
        }
      }

      if (field === "totalExperience") {
        if (
          typeof value !== "number" ||
          !Number.isFinite(value) ||
          value < 0
        ) {
          return res.status(400).json({
            error: "Total experience must be a non-negative number"
          });
        }
      }

      if (field === "workExperience" || field === "internships") {
        const roleField = field === "workExperience"
          ? "jobRole"
          : "role";

        if (
          !Array.isArray(value) ||
          !value.every(item =>
            item &&
            typeof item === "object" &&
            !Array.isArray(item) &&
            typeof item.companyName === "string" &&
            item.companyName.trim() &&
            typeof item[roleField] === "string" &&
            item[roleField].trim()
          )
        ) {
          return res.status(400).json({
            error: `Invalid ${field} data`
          });
        }
      }

      updates[`experienceInfo.${field}`] = value;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid fields provided for update"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      {
        userId: req.user.id,
        "experienceInfo.experienceLevel": { $exists: true }
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!aspirant) {
      return res.status(404).json({
        error: "Experience information not found"
      });
    }

    return res.status(200).json({
      message: "Experience information updated successfully",
      experienceInfo: aspirant.experienceInfo
    });

  } catch (error) {
    console.error("Update Experience Info Error:", error);

    return res.status(500).json({
      error: "Failed to update experience information"
    });
  }
};

export default updateExperienceInfo;
