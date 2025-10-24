import React, { useState } from "react";
// import "./Gallery.css";

// Sample images (you can replace with your Mandir photos)
const images = [
  "/gallery/hanuman1.jpg",
  "/gallery/hanuman2.jpg",
  "/gallery/mandir1.jpg",
  "/gallery/mandir2.jpg",
  "/gallery/aarti1.jpg",
  "/gallery/festival1.jpg",
  "/gallery/bhajan1.jpg",
  "/gallery/devotees1.jpg",
];

function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="gallery-page">
      <h1 className="gallery-title">🖼 Mandir Photo Gallery</h1>
      <p className="gallery-subtitle">Experience the divine moments captured at our Mandir 🙏</p>

      <div className="gallery-grid">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Mandir ${index + 1}`}
            className="gallery-img"
            onClick={() => setSelectedImg(src)}
          />
        ))}
      </div>

      {/* Lightbox Popup */}
      {selectedImg && (
        <div className="lightbox" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="enlarged view" className="lightbox-img" />
        </div>
      )}
    </div>
  );
}

export default Gallery;
