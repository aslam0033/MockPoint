
import Aspirant from "../../../../models/Aspirant.js";

const deleteEducationInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can delete education information"
      });
    }

    const { field } = req.body;

    const allowedFields = [
      "specialization",
      "graduationYear"
    ];

    if (!field || !allowedFields.includes(field)) {
      return res.status(400).json({
        error: "Invalid field. Only optional fields can be deleted."
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id,
      "educationInfo.highestQualification": { $exists: true }
    });

    if (!aspirant) {
      return res.status(404).json({
        error: "Education information not found"
      });
    }

    if (aspirant.educationInfo[field] === undefined) {
      return res.status(404).json({
        error: "Field not found"
      });
    }

    aspirant.set(`educationInfo.${field}`, undefined);

    await aspirant.save();

    return res.status(200).json({
      message: `${field} deleted successfully`,
      educationInfo: aspirant.educationInfo
    });

  } catch (error) {
    console.error("Delete Education Info Error:", error);

    return res.status(500).json({
      error: "Failed to delete education information"
    });
  }
};

export default deleteEducationInfo;
