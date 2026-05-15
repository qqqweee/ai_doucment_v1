import fs from "fs";
import path from "path";

const UPLOAD_FOLDER = path.join(process.cwd(), "uploads");

// Delete files older than 1 hour
const MAX_FILE_AGE = 60 * 60 * 1000;

export const cleanupUploads = () => {
  try {
    if (!fs.existsSync(UPLOAD_FOLDER)) return;

    const files = fs.readdirSync(UPLOAD_FOLDER);

    const now = Date.now();

    files.forEach((file) => {
      const filePath = path.join(UPLOAD_FOLDER, file);

      const stats = fs.statSync(filePath);

      const fileAge = now - stats.mtimeMs;

      if (fileAge > MAX_FILE_AGE) {
        fs.unlinkSync(filePath);

        console.log(`Deleted old temp upload: ${file}`);
      }
    });
  } catch (error) {
    console.log("UPLOAD CLEANUP ERROR:", error.message);
  }
};