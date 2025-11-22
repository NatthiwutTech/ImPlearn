const prisma = require("../config/prisma");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Get all content images
exports.listContent = async (req, res) => {
  try {
    const content = await prisma.content.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(content);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Create content image
exports.createContent = async (req, res) => {
  try {
    const { files } = req.body;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files provided" });
    }

    const uploadPromises = files.map((file) =>
      cloudinary.uploader.upload(file, {
        folder: "ecom/content",
        transformation: [
          { width: 2560, height: 1440, crop: "fill", gravity: "auto" },
          { quality: "auto:good" },
        ],
      })
    );

    const results = await Promise.all(uploadPromises);

    const contentPromises = results.map((result) => {
      console.log("Cloudinary result:", {
        public_id: result.public_id,
        asset_id: result.asset_id,
        url: result.url,
      });
      return prisma.content.create({
        data: {
          asset_id: result.asset_id,
          public_id: result.public_id,
          url: result.url,
          secure_url: result.secure_url,
        },
      });
    });

    const createdContent = await Promise.all(contentPromises);
    res.json(createdContent);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete content image
exports.deleteContent = async (req, res) => {
  try {
    const { id } = req.params;

    const content = await prisma.content.findUnique({
      where: { id: parseInt(id) },
    });

    if (!content) {
      return res.status(404).json({ message: "Content not found" });
    }

    console.log("Deleting content with public_id:", content.public_id);

    // Delete from Cloudinary with error handling
    try {
      const cloudinaryResult = await cloudinary.uploader.destroy(
        content.public_id
      );
      console.log("Cloudinary delete result:", cloudinaryResult);
    } catch (cloudinaryErr) {
      console.error("Error deleting from Cloudinary:", cloudinaryErr);
      // Continue to delete from database even if Cloudinary delete fails
    }

    // Delete from database
    await prisma.content.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Content deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
