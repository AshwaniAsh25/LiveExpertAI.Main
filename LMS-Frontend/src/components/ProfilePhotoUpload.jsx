import { useRef, useState } from "react";

export default function ProfilePhotoUpload({ photo, setPhoto }) {
  const fileRef = useRef(null);
  const [error, setError] = useState("");

  const handleFile = (file) => {
    if (!file) return;

    // ✅ validation
    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      setError("Only JPG, JPEG, PNG allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Max file size is 5MB");
      return;
    }

    setError("");
    setPhoto({
      file,
      preview: URL.createObjectURL(file),
    });
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">Profile Photo</label>

      <div
        onClick={() => fileRef.current.click()}
        className="flex items-center gap-4 border rounded-xl p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
      >
        {/* Preview */}
        {photo?.preview ? (
          <img
            src={photo.preview}
            alt="Profile Preview"
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
            ⬆
          </div>
        )}

        <div>
          <p className="text-sm font-medium">
            Drop a file here or click to upload
          </p>
          <p className="text-xs text-gray-500">
            jpg, jpeg, png (max 5mb)
          </p>
        </div>

        <input
          type="file"
          ref={fileRef}
          hidden
          accept="image/png,image/jpeg"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
