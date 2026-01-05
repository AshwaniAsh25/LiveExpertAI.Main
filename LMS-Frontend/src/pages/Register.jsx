import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import bgImg from "../assets/home/login-bg.png";
import logo from "../assets/home/logo.png";
import { api } from "../utils/api";
import AuthService from "../services/auth";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [trial, setTrial] = useState(false);


  // Determine role from URL
  const [activeRole, setActiveRole] = useState(() => {
    return location.pathname.includes("/tutor") ? "tutor" : "student";
  });



  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
    resume: null,
  });

  const validateStudentForm = () => {
    if (!form.firstName.trim()) return "First name is required";
    if (!form.lastName.trim()) return "Last name is required";
    if (!form.email.trim()) return "Email is required";
    if (!form.phone.trim()) return "Phone number is required";

    if (form.password.length < 8)
      return "Password must be at least 8 characters";

    if (form.password !== form.confirmPassword)
      return "Passwords do not match";

    if (!form.termsAccepted)
      return "You must accept Terms & Privacy Policy";

    return null;
  };

  // Update activeRole when URL changes
  useEffect(() => {
    setActiveRole(location.pathname.includes("/tutor") ? "tutor" : "student");
  }, [location.pathname]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }
  };

  const handleRegister = async () => {
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.toLowerCase(),
      phone: form.phone,
      password: form.password,
      role: activeRole, // student or tutor
    };

    setError("");
    setSuccess("");

    const validationError = validateStudentForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      let res;
      if (activeRole === "student") {
        res = await AuthService.registerStudent(payload);
      } else {
        res = await AuthService.registerTutor(payload);
      }

      if (res.success) {
        setSuccess(
          res.message || "Account created successfully. Please login."
        );

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        throw new Error(res.error?.message || "Registration failed");
      }

    } catch (err) {
      console.error("Registration error:", err);
      setError(err.response?.data?.error?.message || err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="h-screen w-full flex bg-gradient-to-b from-[#E8ECFF] to-[#FFFFFF] overflow-hidden">
      <div className="w-full max-w-[1500px] bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden">

        {/* LEFT SIDE (Fixed) */}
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



        {/* ----------- RIGHT SIDE UI FIXED ----------- */}
        <div className="w-full md:w-1/2 px-6 py-10 md:px-12 overflow-y-auto h-screen">

          <Link to="/" className="flex justify-center mb-4">
            <img src={logo} alt="logo" className="w-40 object-contain" />
          </Link>

          {/* Heading */}
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Create your Account</h2>
            <p className="text-sm text-gray-500">Join our learning community</p>
          </div>

          {/* Role Switch */}
          <div className="flex justify-center mb-6">
            <div className="flex bg-gray-100 p-1 rounded-full gap-2">
              <button
                style={{
                  background: activeRole === "student" ? "#2563eb" : "#e4e4e4",
                  color: activeRole === "student" ? "white" : "#333",
                  padding: "8px 20px",
                  borderRadius: "20px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "all 0.2s"
                }}
                onClick={() => {
                  setActiveRole("student");
                  navigate("/register/student");
                }}
              >
                Student
              </button>
              <button
                style={{
                  background: activeRole === "tutor" ? "#2563eb" : "#e4e4e4",
                  color: activeRole === "tutor" ? "white" : "#333",
                  padding: "8px 20px",
                  borderRadius: "20px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "all 0.2s"
                }}
                onClick={() => {
                  setActiveRole("tutor");
                  navigate("/register/tutor");
                }}
              >
                Tutor
              </button>
            </div>
          </div>

          {/* FIRST & LAST NAME */}
          <div className="flex gap-3 mb-4">
            <div className="w-1/2">
              <label className="text-gray-600 text-sm font-medium">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none"
              />
            </div>

            <div className="w-1/2">
              <label className="text-gray-600 text-sm font-medium">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none"
              />
            </div>
          </div>


          {/* EMAIL */}
          <div className="mb-4">
            <label className="text-gray-600 text-sm font-medium">Email address</label>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none"
            />
          </div>

          {/* PHONE */}
          <div className="mb-4">
            <label className="text-gray-600 text-sm font-medium">Phone number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone number with country code"
              value={form.phone}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none"
            />
          </div>

          {/* RESUME UPLOAD (Optional - Only for Students) */}
          {activeRole === "student" && (
            <div className="mb-4">
              <label className="text-gray-600 text-sm font-medium">
                Resume <span className="text-gray-400 text-xs">(Optional)</span>
              </label>
              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {form.resume && (
                <p className="text-xs text-gray-500 mt-1">
                  Selected: {form.resume.name}
                </p>
              )}
            </div>
          )}

          {/* PASSWORD */}
          <div className="relative mb-4">
            <label className="text-sm font-medium text-gray-600">Password</label>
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

          {/* CONFIRM PASSWORD */}
          <div className="relative mb-6">
            <label className="text-gray-600 text-sm font-medium">Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none"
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


          {/* Terms */}
          <label className="flex items-center gap-2 text-xs text-gray-600 mb-6">
            <input type="checkbox" name="termsAccepted" checked={form.termsAccepted} onChange={handleChange} className="w-4 h-4" />
            I accept <span className="underline text-blue-600 cursor-pointer">Terms of Service</span> & <span className="underline text-blue-600 cursor-pointer">Privacy Policy</span>
          </label>


          {/* Register Button */}
          <button
            onClick={handleRegister}
            className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition"
          >
            Register
          </button>


          {/* Divider */}
          <div className="flex items-center my-6 gap-3">
            <div className="w-full h-[1px] bg-gray-300"></div>
            <p className="text-gray-500 text-sm">or</p>
            <div className="w-full h-[1px] bg-gray-300"></div>
          </div>

          {/* Google */}
          <button className="w-full border py-3 rounded-full flex items-center justify-center gap-3 shadow-sm text-sm bg-[#f8f9fa] hover:bg-gray-100 transition">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" />
            <span>Sign in with Google</span>
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an Account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
