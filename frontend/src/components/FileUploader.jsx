import React, { useRef, useState } from "react";

function FileUploader({ onFileSelected }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const validTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/bmp",
      "image/tiff",
    ];

    if (!validTypes.includes(file.type)) {
      alert("Please upload a PDF or image file.");
      return;
    }

    setFileName(file.name);
    onFileSelected(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="upload-container">
      <div
        className={`dropzone ${isDragging ? "dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="upload-icon">⇪</div>
        <h2>Upload your social post</h2>
        <p>Drop a PDF or image here, or browse from your device.</p>

        <div className="upload-actions">
          <button type="button" onClick={() => fileInputRef.current?.click()}>
            Choose file
          </button>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleChange}
            accept="application/pdf,image/*"
            hidden
          />
        </div>

        {fileName && <div className="selected-file">Selected: {fileName}</div>}
      </div>
    </div>
  );
}

export default FileUploader;
