import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = async (
  filePath
) => {
  const result =
    await cloudinary.uploader.upload(
      filePath,
      {
        folder: "invoice-ai",
      }
    );

  return {
    imageUrl: result.secure_url,
    cloudinaryId: result.public_id,
  };
};

export default uploadToCloudinary;