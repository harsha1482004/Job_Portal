import { useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const uploadResume = async () => {
    if (!file) {
      toast.error("Please choose a file first");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("resume", file);

      await api.post("/users/upload-resume", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Resume Uploaded Successfully");
      setFile(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload Failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Upload Resume</h2>

        <p className="form-hint">PDF or Word documents, up to 5MB.</p>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          className="btn btn-primary"
          onClick={uploadResume}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload Resume"}
        </button>
      </div>
    </div>
  );
}

export default ResumeUpload;
