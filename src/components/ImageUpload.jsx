import { useRef, useState } from "react";
import "./ImageUpload.css";

function ImageUpload() {
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const fileInputRef = useRef();

  const handleImage = (file) => {
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!validTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP images are allowed.");
      return;
    }

    setError("");

    const imageUrl = URL.createObjectURL(file);

    setImage(imageUrl);
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    handleImage(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];
    handleImage(file);
  };

  const removeImage = () => {
    setImage(null);
  };

  return (
    <div className="container">
      <h1>React Image Upload Preview</h1>

      <div
        className="upload-box"
        onClick={() => fileInputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {!image ? (
          <>
            <p>Drag & Drop Image Here</p>
            <span>or Click to Upload</span>
          </>
        ) : (
          <img src={image} alt="Preview" className="preview-image" />
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        hidden
        onChange={handleChange}
      />

      {error && <p className="error">{error}</p>}

      {image && (
        <button className="remove-btn" onClick={removeImage}>
          Remove Image
        </button>
      )}
    </div>
  );
}

export default ImageUpload;