import { useState,useRef } from "react";
import { INDIAN_LANGUAGES } from "../../data/indianLanguages";
import SearchableSelect from "../../components/SearchableSelect";
import MultiSelect from "../../components/MultiSelect";
import ProfilePhotoUpload from "../../components/ProfilePhotoUpload";

export default function PersonalDetails() {
    const [nativeLanguage, setNativeLanguage] = useState("");
  const [languagesKnown, setLanguagesKnown] = useState([]);
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [gender, setGender] = useState("");
const [address, setAddress] = useState("");


const handleSave = async () => {
  try {
    const formData = new FormData();

    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("gender", gender);
    formData.append("address", address);
    formData.append("nativeLanguage", nativeLanguage);
    formData.append("languagesKnown", JSON.stringify(languagesKnown));
    formData.append("bio", bio);

    if (photo) {
      formData.append("profilePhoto", photo);
    }

    const res = await fetch("/api/student/profile", {
      method: "PUT",
      body: formData,
      credentials: "include",
    });

    if (!res.ok) throw new Error("Profile update failed");

    alert("Profile updated successfully");
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};

const handlePhotoUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Only image files allowed");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Max file size is 5MB");
    return;
  }

  setPhoto(file);
  setPreview(URL.createObjectURL(file));
};

const removePhoto = () => {
  setPhoto(null);
  setPreview(null);
};

  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-6">

      <div>
        <h2 className="text-xl font-semibold">Personal Details</h2>
        <p className="text-gray-500 text-sm">
          Please provide your personal information below to complete your profile
        </p>
      </div>

      {/* FULL NAME */}
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <div className="grid md:grid-cols-2 gap-4">
          <input
  className="input"
  placeholder="First name"
  value={fullName}
  onChange={(e) => setFullName(e.target.value)}
/>

          <input className="input" placeholder="Last name" />
        </div>
      </div>

      {/* EMAIL */}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
  className="input w-full"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
      </div>

      {/* PHONE */}
      <div>
        <label className="block text-sm font-medium mb-1">Phone Number</label>
        <input
  className="input w-full"
  placeholder="Phone number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
      </div>

      {/* GENDER */}
      <div>
        <label className="block text-sm font-medium mb-2">Gender</label>
        <div className="flex gap-6">
          {["Male", "Female", "Not Specified"].map((g) => (
  <label key={g} className="flex items-center gap-2">
    <input
      type="radio"
      name="gender"
      value={g}
      checked={gender === g}
      onChange={(e) => setGender(e.target.value)}
    />
    {g}
  </label>
))}

        </div>
      </div>

      {/* ADDRESS */}
      <div>
        <label className="block text-sm font-medium mb-1">Address</label>
        <input
  className="input w-full"
  placeholder="Search your address"
  value={address}
  onChange={(e) => setAddress(e.target.value)}
/>
      </div>

      {/* LANGUAGES */}
      <div className="space-y-6">

      {/* Native Language */}
      <SearchableSelect
        label="Native Language"
        options={INDIAN_LANGUAGES}
        value={nativeLanguage}
        onChange={setNativeLanguage}
        placeholder="Select native language"
      />

      {/* Languages I Know */}
      <MultiSelect
        label="Languages I Know"
        options={INDIAN_LANGUAGES}
        values={languagesKnown}
        setValues={setLanguagesKnown}
      />

    </div>

      {/* BIO */}
      <div>
        <label className="block text-sm font-medium mb-1">A brief introduction</label>
        <textarea
          rows="5"
          className="input w-full"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        <p className="text-xs text-gray-400 text-right">
          Characters count: {bio.length}
        </p>
      </div>

      {/* UPLOAD */}
      <input
  ref={fileInputRef}
  type="file"
  accept="image/png,image/jpeg,image/jpg"
  onChange={handlePhotoUpload}
  style={{ display: "none" }}
/>
<div
  onClick={() => fileInputRef.current.click()}
  className="mt-3 flex items-center gap-4 bg-gray-100 p-4 rounded-xl cursor-pointer hover:bg-gray-200 transition"
>
  {preview ? (
    <div className="relative">
      <img
        src={preview}
        alt="profile"
        className="w-16 h-16 rounded-full object-cover"
      />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          removePhoto();
        }}
        className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs"
      >
        ✕
      </button>
    </div>
  ) : (
    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-xl">
      ⬆
    </div>
  )}

  <div className="text-sm">
    <div className="font-medium">
      Drop a file here or click to upload
    </div>
    <div className="text-gray-500 text-xs">
      jpg, jpeg, png (max 5mb)
    </div>
  </div>
</div>



      {/* SAVE */}
      <div className="flex justify-end">
        <button
  onClick={handleSave}
  className="bg-[#4F46A5] text-white px-6 py-3 rounded-lg"
>
  Save & Update
</button>

      </div>

    </div>
  );
}
