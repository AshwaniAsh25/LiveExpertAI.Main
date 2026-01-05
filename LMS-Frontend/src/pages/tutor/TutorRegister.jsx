import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { api } from "../../utils/api";

import bgImg from "../../assets/home/login-bg.png";
import logo from "../../assets/home/logo.png";

// Country codes list
const COUNTRY_CODES = [
  { code: "+1", country: "USA/Canada" },
  { code: "+44", country: "UK" },
  { code: "+91", country: "India" },
  { code: "+61", country: "Australia" },
  { code: "+86", country: "China" },
  { code: "+81", country: "Japan" },
  { code: "+33", country: "France" },
  { code: "+49", country: "Germany" },
  { code: "+39", country: "Italy" },
  { code: "+34", country: "Spain" },
  { code: "+31", country: "Netherlands" },
  { code: "+46", country: "Sweden" },
  { code: "+47", country: "Norway" },
  { code: "+41", country: "Switzerland" },
  { code: "+55", country: "Brazil" },
  { code: "+52", country: "Mexico" },
];

export default function TutorRegister() {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profileImage, setProfileImage] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState("+91"); // Default to India

  // NEW: local UI state for uploads (no validation change)
  const [profilePreview, setProfilePreview] = useState(null);
  const [resumeName, setResumeName] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    subject: "",
    termsAccepted: false,
    trial: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validateTutorForm = () => {
    if (!form.firstName.trim()) return "First name is required";
    if (!form.lastName.trim()) return "Last name is required";
    if (!form.email.trim()) return "Email is required";
    if (!form.phone.trim()) return "Phone number is required";

    if (!form.subject) return "Please select a subject to teach";

    if (!profileImage) return "Please upload a profile photo";
    if (!resumeFile) return "Please upload your resume";

    if (form.password.length < 8)
      return "Password must be at least 8 characters";

    if (form.password !== form.confirmPassword)
      return "Passwords do not match";

    if (!form.termsAccepted)
      return "You must accept Terms & Privacy Policy";

    return null;
  };

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    // ✅ VALIDATION FIRST (REPLACES requiredFields)
    const validationError = validateTutorForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      // ✅ BACKEND-READY FORM DATA
      const data = new FormData();
      data.append("firstName", form.firstName.trim());
      data.append("lastName", form.lastName.trim());
      data.append("email", form.email.toLowerCase());
      data.append("phone", form.phone);
      data.append("password", form.password);
      data.append("subject", form.subject);
      data.append("role", "tutor");

      if (profileImage) data.append("profileImage", profileImage);
      if (resumeFile) data.append("resume", resumeFile);

      // 🚀 REAL BACKEND CALL
      const res = await api.post("/auth/register-tutor", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(
        res.data.message || "Account created successfully. Please login."
      );

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Tutor registration error:", err);
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="h-screen w-full flex bg-gradient-to-b from-[#E8ECFF] to-[#FFFFFF] overflow-hidden">
      <div className="w-full max-w-[1500px] bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden">
        {/* LEFT SIDE FIXED */}
        <div className="hidden md:flex md:w-1/2 bg-[#F4F6FF] flex-col justify-center items-center 
      py-10 px-6 sticky top-0 h-screen overflow-hidden">
          <img src={bgImg} alt="education" className="w-40 md:w-64 mb-6 object-contain" />
          <h2 className="text-lg font-semibold text-gray-700 text-center">
            Distance Learning Programs
          </h2>
          <p className="text-gray-500 text-center text-sm mt-2">
            Attend live & recorded classes anytime at your convenience.
          </p>
        </div>


        {/* ----------- RIGHT SIDE (FORM) – 60% ----------- */}

        <div className="w-full md:w-1/2 px-6 py-10 md:px-12 overflow-y-auto h-screen">
          <Link to="/" className="flex justify-center mb-4">
            <img src={logo} alt="logo" className="w-40 object-contain" />
          </Link>

          {/* Heading */}
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Create your Account
            </h2>
            <p className="text-sm text-gray-500">Join our learning community</p>
          </div>

          {/* Student / Tutor switch (kept same) */}
          <div className="flex justify-center mb-6">
            <div className="flex bg-gray-100 p-1 rounded-full gap-2">
              <button
                onClick={() => navigate("/register/student")}
                className={`
                  px-6 py-2 rounded-full text-sm transition -all ${location.pathname === "/register/student"
                    ? "bg-blue-600 text-white"
                    : "text-gray-700"
                  }`}
                style={{ outline: "none", border: "none" }}
              >
                Student
              </button>

              <button
                onClick={() => navigate("/register/tutor")}
                className={`px-6 py-2 rounded-full text-sm transition-all ${location.pathname === "/register/tutor"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700"
                  }`}
                style={{ outline: "none", border: "none" }}
              >
                Tutor
              </button>
            </div>
          </div>

          {/* First & Last name */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium text-gray-600">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-200 text-sm"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-200 text-sm"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-600">
              Email address
            </label>
            <input
              type="text"
              name="email"
              placeholder="Email address"
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-200 text-sm"
              required
            />
          </div>

          {/* Phone with country code */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-600">
              Phone Number
            </label>

            <div className="flex items-center gap-2 mt-2">
              <select
                value={countryCode}
                onChange={(e) => {
                  setCountryCode(e.target.value);
                  setForm({
                    ...form,
                    phone: `${e.target.value} ${form.phone.replace(
                      /^\+\d+\s?/,
                      ""
                    )}`,
                  });
                }}
                className="w-[90px] px-3 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer focus:ring-2 focus:ring-blue-500"
                required
              >
                {COUNTRY_CODES.map((code, idx) => (
                  <option key={idx} value={code.code}>
                    {code.code} {code.country}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="phone"
                placeholder="Phone number"
                value={form.phone.replace(/^\+\d+\s?/, "")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: `${countryCode} ${e.target.value}`,
                  })
                }
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="relative mb-4">
            <label className="text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              name="password"
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[44px] text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative mb-4">
            <label className="text-sm font-medium text-gray-600">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-200 text-sm"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[44px] text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </button>
          </div>


          {/* 🔹 NEW: Upload Profile Photo */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-600">
              Upload Profile Photo
            </label>
            <div className="mt-2 flex items-center gap-4">
              <label className="inline-flex items-center px-4 py-2 border rounded-full text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
                  alt="profile upload"
                  className="w-6 h-6 opacity-80"
                />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setProfileImage(file);
                    setProfilePreview(URL.createObjectURL(file));
                  }}

                />
                Upload Photo
              </label>
              {profilePreview && (
                <img
                  src={profilePreview}
                  alt="Preview"
                  className="w-10 h-10 rounded-full object-cover border"
                />
              )}
            </div>
          </div>

          {/* 🔹 NEW: Upload Resume */}
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-600">
              Upload Resume (PDF / DOC)
            </label>
            <div className="mt-2 flex items-center gap-3">
              <label className="inline-flex items-center px-4 py-2 border rounded-full text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/337/337946.png"
                  alt="resume"
                  className="w-6 h-6 opacity-80"
                />
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setResumeFile(file);
                    setResumeName(file.name);
                  }}

                />
                Upload Resume
              </label>
              {resumeName && (
                <span className="text-xs text-gray-500 truncate max-w-[180px]">
                  {resumeName}
                </span>
              )}
            </div>
          </div>


          {/* Your Role */}
          <div className="mb-8">
            <label className="text-sm font-medium text-gray-600">
              Subject To Teach
            </label>
            <select
              name="subject"
              onChange={handleChange}
              required
              className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            >
              <option value="">Select your subject</option>
              <option value="Frontend Trainer">python</option>
              <option value="Backend Trainer">Java</option>
              <option value="Full Stack Trainer">C</option>
              <option value="Data Science Trainer">Html</option>
              <option value="Data Science Trainer">css</option>
              <option value="Data Science Trainer">Java Script</option>
            </select>
          </div>

          {/* Terms */}
          <div className="flex gap-4 items-center mb-6">
            <input
              type="checkbox"
              name="termsAccepted"
              onChange={handleChange}
              className="w-5 h-5 accent-blue-600"
            />
            <p className="text-sm text-gray-700">
              I accept{" "}
              <span className="text-blue-600 underline">
                Terms of Service
              </span>{" "}
              &{" "}
              <span className="text-blue-600 underline">Privacy Policy</span>
            </p>
          </div>

          {/* Register button */}
          <button
            onClick={handleRegister}
            className="w-full bg-blue-600 text-white py-3 rounded-full text-sm hover:bg-blue-700 transition mb-4"
          >
            Register
          </button>

          {/* Already account */}
          <p className="text-center text-sm mb-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium underline"
            >
              Sign in
            </Link>
          </p>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-full h-[1px] bg-gray-300" />
            <span className="text-gray-500 text-sm">or</span>
            <div className="w-full h-[1px] bg-gray-300" />
          </div>

          {/* Google sign-in (unchanged) */}
          <button className="w-full border py-3 rounded-full flex items-center justify-center gap-3 shadow-sm text-sm hover:bg-gray-100 transition">
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              className="w-5 h-5"
              alt="Google"
            />
            Sign in with Google
          </button>
        </div>
      </div>
    </div>
  );
}
