import { useState, useEffect } from "react";
import { UploadDropzone } from "@uploadthing/react";
import { utapi } from "uploadthing/client";

export default function EventGallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await utapi.listFiles();
        const imageFiles = res.filter(file => file.key.endsWith(".jpg") || file.key.endsWith(".png"));
        setImages(imageFiles);
      } catch (err) {
        console.error("Fehler beim Laden der Bilder:", err);
      }
    };
    fetchImages();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black p-4">
      <h1 className="text-3xl font-bold text-center mb-6">📸 Event-Galerie</h1>
      <div className="max-w-md mx-auto mb-8">
        <UploadDropzone
          endpoint="imageUploader"
          onClientUploadComplete={() => window.location.reload()}
          onUploadError={(error) => alert(`Uploadfehler: ${error.message}`)}
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <img
            key={img.key}
            src={img.url}
            alt="Uploaded"
            className="rounded-2xl shadow-md object-cover w-full h-48"
          />
        ))}
      </div>
    </div>
  );
}