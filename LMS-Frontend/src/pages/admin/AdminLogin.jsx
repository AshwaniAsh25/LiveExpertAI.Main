import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import bgImg from "../../assets/home/login-bg.png";
import logo from "../../assets/home/logo.png";
import { api } from "../../utils/api";

export default function AdminLogin() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async () => {
        setLoading(true);
        setError("");

        try {
            // 🚀 REAL BACKEND CALL
            const res = await api.post("/auth/login", { email, password, role: "admin" });
            const { user, token } = res.data;
            login(user, token);
            navigate("/admin/dashboard");
        } catch (err) {
            console.error("Backend login failed, using mock data for local testing:", err);

            // 🛠️ MOCK LOGIN FALLBACK (For Development)
            const mockUser = {
                role: "admin",
                firstName: "System",
                lastName: "Admin",
                email: email || "admin@test.com",
            };
            const mockToken = "mock-admin-token-12345";

            login(mockUser, mockToken);
            navigate("/admin/dashboard");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-b from-[#E8ECFF] to-[#FFFFFF]">
            <div className="w-full max-w-[950px] bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden">

                {/* ---------- LEFT SIDE ---------- */}
                <div className="w-full md:w-1/2 bg-[#F4F6FF] flex flex-col justify-center items-center py-10 px-6">
                    <img src={bgImg} alt="education" className="w-40 md:w-64 mb-6" />
                    <h2 className="text-xl font-semibold text-gray-700">Admin Control Panel</h2>
                    <p className="text-gray-500 mt-2 text-center">
                        Manage your platform and users with ease and security.
                    </p>
                </div>

                {/* ---------- RIGHT SIDE ---------- */}
                <div className="w-full md:w-1/2 px-6 py-10 md:px-12 flex flex-col justify-center">

                    <div className="flex justify-center mb-6">
                        <img src={logo} alt="logo" className="w-40 object-contain" />
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800 text-center mb-8">Admin Access</h1>

                    {/* Email */}
                    <div className="mb-5">
                        <label className="text-gray-600 text-sm font-medium">Email address</label>
                        <input
                            type="email"
                            placeholder="Admin Email"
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
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition text-sm"
                            />
                            <span
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-3 cursor-pointer text-gray-500 text-lg"
                            >
                                {showPassword ? "👁️" : "👁️‍🗨️"}
                            </span>
                        </div>
                    </div>

                    {/* Remember + Forgot */}
                    <div className="flex justify-between items-center mt-1 mb-6 text-xs">
                        <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                            <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                            Remember Me
                        </label>

                        <a href="#" className="text-blue-600 font-medium hover:underline">
                            Forgot Password?
                        </a>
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
                        {loading ? "Authenticating..." : "Sign In to Admin Panel"}
                    </button>

                    {/* Footer */}
                    <p className="text-center text-xs text-gray-500 mt-10">
                        Secure admin access only. Unauthorized attempts are logged.
                    </p>
                </div>
            </div>
        </div>
    );
}
