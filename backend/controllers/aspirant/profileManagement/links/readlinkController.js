
import Aspirant from "../../../../models/Aspirant.js";

const readLink = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can access resume and links"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    }).select("resumeAndLinks");

    if (!aspirant || !aspirant.resumeAndLinks) {
      return res.status(404).json({
        error: "Resume and links information not found"
      });
    }

    return res.status(200).json({
      resumeAndLinks: aspirant.resumeAndLinks
    });

  } catch (error) {
    console.error("Read Resume And Links Error:", error);

    return res.status(500).json({
      error: "Failed to fetch resume and links"
    });
  }
};

export default readLink;
