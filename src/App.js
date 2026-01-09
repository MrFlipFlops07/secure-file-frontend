import { useEffect, useState } from "react";
import { Amplify } from "aws-amplify";
import { fetchAuthSession } from "aws-amplify/auth";

import awsConfig from "./aws-config";

import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

import Upload from "./components/Files/Upload";
import FileList from "./components/Files/FileList";
import { getFiles } from "./services/api";

Amplify.configure(awsConfig);

function App({ signOut, user }) {
  const [files, setFiles] = useState([]);
  const [role, setRole] = useState("user");

  // ✅ Read role from Cognito token (NO  anywhere)
  useEffect(() => {
    const loadRole = async () => {
      const session = await fetchAuthSession();
      const groups =
        session.tokens?.accessToken?.payload["cognito:groups"] || [];
      setRole(groups.includes("admin") ? "admin" : "user");
    };

    loadRole();
  }, []);

  // ✅ Load files
  const loadFiles = async () => {
    const data = await getFiles();
    setFiles(data);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Secure File Storage</h2>

      <p>Welcome, {user.username}</p>
      <p><b>Role:</b> {role}</p>

      <button onClick={signOut}>Logout</button>

      <hr />

      {/* ✅ Upload allowed for ALL users */}
      <Upload onUploadSuccess={loadFiles} />

      <hr />

      <FileList files={files} role={role} />
    </div>
  );
}

export default withAuthenticator(App);