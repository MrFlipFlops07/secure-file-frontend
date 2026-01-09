import { useState } from "react";
import { getUploadUrl, saveFileMetadata } from "../../services/api";

function Upload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }
  
    try {
      setLoading(true);
  
      // 1️⃣ get presigned URL
      const { url, fields } = await getUploadUrl(file.name);
  
      // 2️⃣ upload to S3
      const formData = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append("file", file);
  
      const uploadResponse = await fetch(url, {
        method: "POST",
        body: formData
      });
  
      if (!uploadResponse.ok) {
        throw new Error("S3 upload failed");
      }
  
      // ✅ 3️⃣ save metadata to DynamoDB
      await saveFileMetadata({
        fileName: file.name,
        s3Key: fields.key,
        size: file.size
      });
  
      alert("File uploaded successfully");
  
      // ✅ 4️⃣ refresh table
      onUploadSuccess();
      setFile(null);
  
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Upload File</h3>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}

export default Upload;