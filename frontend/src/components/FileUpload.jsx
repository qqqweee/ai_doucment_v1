import { uploadInvoice } from "../services/invoiceApi";

function FileUpload({
  image,
  setImage,
  setInvoiceData,
  loading,
  setLoading,
  setPreviewUrl,
  setActiveField,
  setTempImagePath,
}) {
  const handleImageChange = (event) => {
    const file =
      event.target.files[0];

    if (!file) return;

    setImage(file);

    setPreviewUrl(
      URL.createObjectURL(file)
    );

    setInvoiceData(null);

    setActiveField(null);
  };

  const handleUpload = async () => {
    if (!image) return;

    const formData =
      new FormData();

    formData.append(
      "invoice",
      image
    );

    try {
      setLoading(true);

      const data =
        await uploadInvoice(
          formData
        );

      setInvoiceData(
        data.data
      );

      setTempImagePath(
        data.imagePath
      );

      setLoading(false);
    } catch (error) {
      setLoading(false);

      alert(
        "AI service is currently busy. Please retry in a few seconds."
      );

      console.log(error);
    }
  };

  return (
    <div className="flex flex-col gap-4 mb-8">
      <input
        type="file"
        onChange={
          handleImageChange
        }
        className="border p-3 rounded-lg"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-500"
      >
        {loading
          ? "Extracting Invoice..."
          : "Upload Invoice"}
      </button>
    </div>
  );
}

export default FileUpload;