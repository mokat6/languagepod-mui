"use client";
import { Box } from "@mui/material";
import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return; // require title

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);

    const res = await fetch("/api/video/upload", {
      method: "POST",
      body: formData,
    });

    setLoading(false);
    if (res.ok) {
      // alert("Upload successful!");
      setSuccess(true);
      setFile(null);
      setTitle("");
      setDescription("");
    } else {
      alert("Upload failed");
    }
  };

  return (
    <>
      {success && <Box sx={{ bgcolor: "pink", color: "black", pl: 4 }}>file uploaded OK</Box>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Video File:
            <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
          </label>
        </div>
        <div>
          <label>
            Title:
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </label>
        </div>
        <div>
          <label>
            Description:
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
    </>
  );
}
