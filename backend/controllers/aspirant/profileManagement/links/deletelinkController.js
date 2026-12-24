
import Aspirant from "../../../../models/Aspirant.js";

const deleteLink = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can delete resume and links"
      });
    }

    const { field } = req.body;

    const allowedFields = [
      "resumeUrl",
      "linkedinUrl",
      "githubUrl",
      "portfolioUrl"
    ];

    if (!allowedFields.includes(field)) {
      return res.status(400).json({
        error: "Invalid field provided"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    });

    if (!aspirant || !aspirant.resumeAndLinks) {
      return res.status(404).json({
        error: "Resume and links information not found"
      });
    }

    if (!aspirant.resumeAndLinks[field]) {
      return res.status(404).json({
        error: "Field is already empty or does not exist"
      });
    }

    // Clear only the selected field
    aspirant.set(`resumeAndLinks.${field}`, "");

    await aspirant.save();

    return res.status(200).json({
      message: `${field} deleted successfully`,
      resumeAndLinks: aspirant.resumeAndLinks
    });

  } catch (error) {
    console.error("Delete Resume And Links Error:", error);

    return res.status(500).json({
      error: "Failed to delete the selected field"
    });
  }
};

export default deleteLink;
