import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import bgImg from "../assets/home/login-bg.png";
import logo from "../assets/home/logo.png";
import { api } from "../utils/api";
import AuthService from "../services/auth";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();


  const [activeRole, setActiveRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Forgot Password & Google State
  const [view, setView] = useState("login");
  const [resetEmail, setResetEmail] = useState("");
  const [resetStatus, setResetStatus] = useState("");

  // Google Sim State
  const [googleStep, setGoogleStep] = useState("email"); // email | password
  const [googleEmail, setGoogleEmail] = useState("");
  const [googlePassword, setGooglePassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleResetPassword = () => {
    if (!resetEmail) {
      setResetStatus("Please enter your email address.");
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setResetStatus("");
      setView("emailSent");
    }, 1500);
  };

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    // Determine credentials based on view
    const isGoogle = view === "google";
    const loginEmail = isGoogle ? googleEmail : email;
    const loginPassword = isGoogle ? googlePassword : password;

    try {
      let res;
      if (activeRole === "student") {
        res = await AuthService.loginStudent(loginEmail, loginPassword);
      } else {
        res = await AuthService.loginTutor(loginEmail, loginPassword);
      }

      // Check for success in the standard response format
      if (res.success && res.data) {
        const { user, token } = res.data; // Backend returns user and token inside data object
        // Save user & token in Auth Context
        login(user, token);

        // Redirect based on role
        if (location.state?.from) {
          navigate(location.state.from);
        } else if (activeRole === "student") {
          navigate("/student/dashboard");
        } else if (activeRole === "tutor") {
          navigate("/tutor/dashboard");
        }
      } else {
        throw new Error(res.error?.message || "Login failed");
      }

    } catch (err) {
      console.error("Backend login failed:", err);
      setError(err.response?.data?.error?.message || err.message || "Login failed. Please check your credentials.");

      // Removed Mock Fallback to ensure real integration.
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex bg-gradient-to-b from-[#E8ECFF] to-[#FFFFFF] overflow-hidden">
      <div className="w-full max-w-[1500px] bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden">

        {/* ---------- LEFT SIDE ---------- */}
        <div className="hidden md:flex w-full md:w-[60%] bg-[#F4F6FF] flex-col justify-center items-center py-10 px-6 sticky top-0 h-screen overflow-hidden">
          <img src={bgImg} alt="education" className="w-40 md:w-64 mb-6 object-contain" />
          <h2 className="text-xl font-semibold text-gray-700">Distance Learning Programs</h2>
          <p className="text-gray-500 mt-2 text-center">
            Attend live & recorded classes anytime at your convenience.
          </p>
        </div>

        {/* ---------- RIGHT SIDE ---------- */}
        <div className="w-full md:w-[40%] px-6 py-10 md:px-12 overflow-y-auto h-screen relative">

          {view === "login" ? (
            <>
              <Link
                to="/"
                className="absolute top-4 left-4 p-2 rounded-full hover:bg-gray-100 transition z-10 text-gray-500"
                title="Back to Home"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                  />
                </svg>
              </Link>
              <Link to="/" className="flex justify-center mb-6">
                <img src={logo} alt="logo" className="w-40 object-contain" />
              </Link>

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
                    onClick={() => setActiveRole("student")}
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
                    onClick={() => setActiveRole("tutor")}
                  >
                    Tutor
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="text-gray-600 text-sm font-medium">Email address</label>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-2 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition text-sm"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="text-gray-600 text-sm font-medium">Password</label>
                <div className="relative mt-2">
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition text-sm"
                  />
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex justify-between items-center mt-1 mb-6 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                  <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                  Remember Me
                </label>

                <button
                  onClick={() => setView("forgot")}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              {error && (
                <p className="text-red-600 text-sm text-center mb-3">
                  {error}
                </p>
              )}

              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-full mt-2 text-sm hover:bg-blue-700 transition disabled:opacity-60"
              >
                {loading ? "Signing in..." : `Sign In as ${activeRole === "student" ? "Student" : "Tutor"}`}
              </button>


              {/* Divider */}
              <div className="flex items-center my-6 gap-3">
                <div className="w-full h-[1px] bg-gray-300"></div>
                <p className="text-gray-500 text-sm">or</p>
                <div className="w-full h-[1px] bg-gray-300"></div>
              </div>

              {/* Google */}
              <button
                onClick={() => setView("google")}
                className="w-full border py-3 rounded-full flex items-center justify-center gap-3 shadow-sm text-sm bg-[#f8f9fa] hover:bg-gray-100 transition"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="google" />
                <span>Sign in with Google</span>
              </button>

              {/* Register Link */}
              <p className="text-center text-sm text-gray-500 mt-6">
                New here?{" "}
                <Link
                  to={activeRole === "tutor" ? "/register/tutor" : "/register/student"}
                  className="text-blue-600 font-medium"
                >
                  Create an account
                </Link>
              </p>
            </>
          ) : view === "emailSent" ? (
            // EMAIL SENT SUCCESS VIEW
            <div className="flex flex-col h-full relative">
              {/* Logo Top Left */}
              <div className="absolute top-0 left-0 pt-0">
                <img src={logo} alt="LiveExpert Logo" className="w-32 object-contain" />
              </div>

              <div className="flex flex-col items-center justify-center h-full text-center px-4">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-yellow-500">
                    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                  </svg>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-3">Email sent!</h2>

                <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-8">
                  We've sent an email to the address you provided. Follow the instructions in the email to update your password, or choose Sign In if you don't want to change your password at this time.
                </p>

                <button
                  onClick={() => {
                    setView("login");
                    setResetStatus("");
                  }}
                  className="px-8 py-2.5 bg-[#2C333A] text-white font-medium rounded-lg hover:bg-black transition-colors"
                >
                  Sign In
                </button>
              </div>
            </div>
          ) : view === "google" ? (
            // GOOGLE SIGN IN VIEW
            <div className="flex flex-col h-full justify-center px-4 relative">
              {/* BACK ARROW */}
              <button
                onClick={() => {
                  setView("login");
                  setGoogleStep("email");
                }}
                className="absolute top-0 left-0 p-2 rounded-full hover:bg-gray-100 transition"
                title="Back to Login"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 text-gray-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </button>
              <div className="text-center mb-8">
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-10 h-10 mx-auto mb-4" alt="Google" />
                <h2 className="text-2xl font-medium text-gray-800">
                  {googleStep === "email" ? "Sign in" : "Welcome"}
                </h2>

                {googleStep === "email" ? (
                  <p className="text-base text-gray-600 mt-2">Use your Google Account</p>
                ) : (
                  <div
                    className="mt-2 flex items-center justify-center gap-2 border border-gray-200 rounded-full p-1 pr-3 w-fit mx-auto cursor-pointer hover:bg-gray-50 transition"
                    onClick={() => setGoogleStep("email")}
                    title="Switch account"
                  >
                    <div className="w-5 h-5 bg-purple-600 rounded-full text-white flex items-center justify-center text-xs font-bold">
                      {googleEmail.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm text-gray-700 font-medium">{googleEmail}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>

              <div className="w-full max-w-sm mx-auto space-y-6">
                {/* INPUT FIELD AREA */}
                {googleStep === "email" ? (
                  <div className="relative pt-2">
                    <input
                      type="email"
                      value={googleEmail}
                      onChange={(e) => setGoogleEmail(e.target.value)}
                      className="peer w-full border border-gray-300 rounded px-3 pt-4 pb-2 text-base focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none placeholder-transparent"
                      placeholder="Email or phone"
                      id="googleEmail"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && googleEmail) setGoogleStep("password");
                      }}
                    />
                    <label
                      htmlFor="googleEmail"
                      className="absolute left-3 top-0 text-xs text-gray-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-600 bg-white px-1"
                    >
                      Email or phone
                    </label>
                  </div>
                ) : (
                  <div className="relative pt-2">
                    <input
                      type="password"
                      value={googlePassword}
                      onChange={(e) => setGooglePassword(e.target.value)}
                      className="peer w-full border border-gray-300 rounded px-3 pt-4 pb-2 text-base focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none placeholder-transparent"
                      placeholder="Enter your password"
                      id="googlePassword"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && googlePassword) handleLogin();
                      }}
                    />
                    <label
                      htmlFor="googlePassword"
                      className="absolute left-3 top-0 text-xs text-gray-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-600 bg-white px-1"
                    >
                      Enter your password
                    </label>

                    <div className="mt-4 flex items-center">
                      <input type="checkbox" id="showPass" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        onChange={(e) => {
                          const el = document.getElementById("googlePassword");
                          if (el) el.type = e.target.checked ? "text" : "password";
                        }}
                      />
                      <label htmlFor="showPass" className="ml-2 text-sm text-gray-600 cursor-pointer">Show password</label>
                    </div>
                  </div>
                )}

                {/* EXTRA LINKS */}
                <div>
                  {googleStep === "email" ? (
                    <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 text-left block">
                      Forgot email?
                    </button>
                  ) : (
                    <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 text-left block">
                      Forgot password?
                    </button>
                  )}
                </div>

                {googleStep === "email" && (
                  <p className="text-sm text-gray-600 block">
                    Not your computer? Use Guest mode to sign in privately. <a href="#" className="text-blue-600 font-semibold hover:underline">Learn more</a>
                  </p>
                )}

                {/* BUTTONS */}
                <div className="flex justify-between items-center pt-8">
                  {googleStep === "email" ? (
                    <button
                      onClick={() => setView("login")}
                      className="text-blue-600 font-semibold text-sm hover:bg-blue-50 px-4 py-2 rounded transition"
                    >
                      Create account
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    onClick={() => {
                      if (googleStep === "email") {
                        if (googleEmail.trim()) setGoogleStep("password");
                      } else {
                        handleLogin();
                      }
                    }}
                    className="bg-[#1a73e8] text-white px-6 py-2 rounded font-medium text-sm hover:bg-[#1557b0] transition shadow-sm ml-auto"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // FORGOT PASSWORD VIEW
            <div className="flex flex-col h-full justify-center">
              <div className="mb-20 flex items-center gap-2">
                {/* BACK ARROW */}
                <button
                  onClick={() => {
                    setView("login");
                    setResetStatus("");
                  }}
                  className="p-1 rounded-full hover:bg-gray-100 transition"
                  title="Back to Login"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-gray-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                </button>
                <img src={logo} alt="LiveExpert Logo" className="w-40 object-contain" />
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">Reset Password</h2>
              <p className="text-gray-500 text-sm mb-8">
                Enter your email address and click the <span className="font-semibold text-gray-500">Send Email</span> button.
              </p>

              <div className="mb-6">
                <label className="text-gray-700 font-medium text-sm block mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 outline-none text-gray-700 placeholder-gray-400"
                />
              </div>

              {resetStatus && (
                <p className={`text-sm mb-4 ${resetStatus.includes("sent") ? "text-green-600" : "text-red-500"}`}>
                  {resetStatus}
                </p>
              )}

              <button
                onClick={handleResetPassword}
                disabled={loading}
                className="w-full bg-[#2C333A] text-white font-medium py-3 rounded-lg hover:bg-black transition-colors disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Email"}
              </button>

              <div className="mt-12 text-center">
                <p className="text-gray-500 text-sm">
                  Remember your password?{" "}
                  <button
                    onClick={() => {
                      setView("login");
                      setResetStatus("");
                    }}
                    className="text-yellow-500 font-semibold hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </div>
          )}


        </div>
      </div>
    </div>
  );
}
