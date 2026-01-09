const API_BASE_URL =
  "https://ahco1ca9l6.execute-api.ap-south-1.amazonaws.com/prod";

// -------- UPLOAD --------
export async function getUploadUrl(fileName) {
  const response = await fetch(`${API_BASE_URL}/upload-url`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ fileName })
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Backend error:", text);
    throw new Error("Failed to get upload URL");
  }

  const data = await response.json();

  return {
    url: data.url,
    fields: data.fields
  };
}

// -------- LIST FILES --------
export async function getFiles() {
  const response = await fetch(`${API_BASE_URL}/files`);

  if (!response.ok) {
    throw new Error("Failed to fetch files");
  }

  return await response.json();
}

export async function saveFileMetadata(data) {
  await fetch(`${API_BASE_URL}/save-metadata`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

export async function getDownloadUrl(s3Key) {
  const res = await fetch(
    "https://ahco1ca9l6.execute-api.ap-south-1.amazonaws.com/prod/download-url",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ s3Key })
    }
  );

  if (!res.ok) {
    throw new Error("Failed to get download URL");
  }

  return res.json(); // { url }
}