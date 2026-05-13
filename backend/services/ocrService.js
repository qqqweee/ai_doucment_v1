import Tesseract from "tesseract.js";

const extractTextFromImage = async (
    imagePath
) => {
    try {
        const result =
            await Tesseract.recognize(
                imagePath,
                "eng"
            );

        return result.data.text;

    } catch (error) {
        console.log(error);
        throw error;
    }
};

export default extractTextFromImage;