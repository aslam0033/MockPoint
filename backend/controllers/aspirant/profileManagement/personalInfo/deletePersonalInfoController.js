
import Aspirant from "../../../../models/Aspirant.js";

const deletePersonalInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can delete personal information"
      });
    }

    const { field } = req.body;

    // Fields that can be deleted
    const allowedFields = [
      "profilePicture",
      "phone",
      "dateOfBirth",
      "city",
      "state",
      "country",
      "bio"
    ];

    if (!field || !allowedFields.includes(field)) {
      return res.status(400).json({
        error: "Invalid field. You cannot delete this field."
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    });

    if (!aspirant || !aspirant.personalInfo) {
      return res.status(404).json({
        error: "Personal information not found"
      });
    }

    if (aspirant.personalInfo[field] === undefined) {
      return res.status(404).json({
        error: "Field not found"
      });
    }

    // Remove only the requested field
    aspirant.personalInfo[field] = undefined;

    await aspirant.save();

    return res.status(200).json({
      message: `${field} deleted successfully`,
      personalInfo: aspirant.personalInfo
    });

  } catch (error) {
    console.error("Delete Personal Info Error:", error);

    return res.status(500).json({
      error: "Failed to delete personal information"
    });
  }
};

export default deletePersonalInfo;
