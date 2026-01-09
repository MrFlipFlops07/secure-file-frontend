import { useEffect, useState } from "react";
import { getFiles, getDownloadUrl } from "../../services/api";

function FileList({ role }) {   // ✅ role comes from props
  const [files, setFiles] = useState([]);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    const data = await getFiles();
    setFiles(data);
  };

  const handleDownload = async (s3Key) => {
    const { url } = await getDownloadUrl(s3Key);
    window.open(url, "_blank");
  };

  return (
    <div>
      <h3>Your Files</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {files.map((file) => (
            <tr key={file.fileId}>
              <td>{file.fileName}</td>
              <td>
                <button onClick={() => handleDownload(file.s3Key)}>
                  Download
                </button>

                {/* ✅ ADMIN ONLY */}
                {role === "admin" && (
                  <button style={{ marginLeft: "10px" }}>
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FileList;