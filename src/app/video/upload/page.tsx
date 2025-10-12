"use client";
import { Box, Button, Container, LinearProgress, TextField, Typography, Alert } from "@mui/material";
import { useEffect, useRef, useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  const xhrRef = useRef<XMLHttpRequest | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    setProgress(0);
    e.preventDefault();
    if (!file || !title) return;

    setLoading(true);
    setSuccess(false);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);

    const xhr = new XMLHttpRequest();
    xhrRef.current = xhr;

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        setProgress(percent);
      }
    });

    xhr.addEventListener("load", () => {
      setLoading(false);
      if (xhr.status === 200) {
        setSuccess(true);
        setFile(null);
        setTitle("");
        setDescription("");
      } else {
        alert("Upload failed");
      }
    });

    xhr.addEventListener("error", () => {
      setLoading(false);
      alert("Upload error");
    });

    xhr.open("POST", "/api/video/upload");
    xhr.send(formData);
  };

  useEffect(() => {
    return () => {
      if (xhrRef.current) {
        xhrRef.current.abort();
        xhrRef.current = null;
      }
    };
  }, []);

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Upload Video
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          File uploaded successfully!
        </Alert>
      )}

      {loading && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" gutterBottom>
            Uploading... {progress}%
          </Typography>
          <LinearProgress variant="determinate" value={progress} />
        </Box>
      )}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Button variant="contained" component="label" sx={{ textTransform: "none" }}>
          {file ? file.name : "Choose Video File"}
          <input type="file" accept="video/*" hidden onChange={(e) => setFile(e.target.files?.[0] || null)} required />
        </Button>

        <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />

        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={4}
        />

        <Button type="submit" variant="contained" color="primary" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </Button>
      </Box>
    </Container>
  );
}
