import React, { useState } from "react";
import ImageGrid from "./components/ImageGrid.jsx";
import ImageModal from "./components/ImageModal.jsx";

const App = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      id: 1,
      title: "Mountain View",
      desc: "A beautiful mountain range captured during sunset.",
      src: "https://picsum.photos/id/101/600/400",
      related: [
        "https://picsum.photos/id/102/300/200",
        "https://picsum.photos/id/103/300/200",
      ],
    },
    {
      id: 2,
      title: "City Night Lights",
      desc: "Night view of a modern city illuminated with neon lights.",
      src: "https://picsum.photos/id/104/600/400",
      related: [
        "https://picsum.photos/id/105/300/200",
        "https://picsum.photos/id/106/300/200",
      ],
    },
    {
      id: 3,
      title: "Forest Path",
      desc: "A peaceful path inside a dense green forest.",
      src: "https://picsum.photos/id/107/600/400",
      related: [
        "https://picsum.photos/id/108/300/200",
        "https://picsum.photos/id/109/300/200",
      ],
    }
  ];

  return (
    <div className="app-container">
      <h1 className="title">Advanced Image Gallery</h1>
      <p className="subtitle">
        Click any image to view details & explore related pictures.
      </p>

      <ImageGrid images={images} onImageClick={setSelectedImage} />

      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onImageSelect={(img) => setSelectedImage(img)}
        />
      )}
    </div>
  );
};

export default App;
