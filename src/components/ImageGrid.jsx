import React from "react";

const ImageGrid = ({ images, onImageClick }) => {
  return (
    <div className="image-grid">
      {images.map((img) => (
        <div className="grid-item" key={img.id} onClick={() => onImageClick(img)}>
          <img src={img.src} className="grid-image" />
          <div className="img-caption">{img.title}</div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
