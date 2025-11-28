import React from "react";

const ImageModal = ({ image, onClose, onImageSelect }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>

        <img src={image.src} className="modal-image" />

        <h2 className="modal-title">{image.title}</h2>
        <p className="modal-desc">{image.desc}</p>

        <h3>Related Images</h3>

        <div className="related-grid">
          {image.related.map((r, index) => (
            <img
              key={index}
              src={r}
              className="related-img"
              onClick={() =>
                onImageSelect({
                  id: image.id + index,
                  src: r,
                  title: image.title,
                  desc: image.desc,
                  related: image.related
                })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
