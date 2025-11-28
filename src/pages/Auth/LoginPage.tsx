import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Toast from "../../components/Toast/Toast";
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from "lucide-react";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState<null | {
    message: string;
    type: "success" | "error";
  }>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      // Important: use HTTPS in production!
      const res = await fetch("http://localhost:5099/v1/User/Login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        showToast(data.message || "Login failed. Please check your credentials.", "error");
        return;
      }

      if (!data.token) {
        showToast("Authentication failed. Please try again.", "error");
        return;
      }

      const roleStr = String(data.role ?? "");
      const usernameFromApi = data.username || data.userName || "";
      const emailFromApi = data.email || email || "";

      // Save credentials in localStorage for app persistence
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", roleStr);
      localStorage.setItem("username", usernameFromApi);
      localStorage.setItem("userEmail", emailFromApi);

      // Update context
      login(data.token, roleStr, usernameFromApi, emailFromApi);

      showToast("Login successful! Redirecting...", "success");

      const normRole = roleStr.toLowerCase();

      setTimeout(() => {
        if (normRole === "admin" || normRole === "1") {
          navigate("/admin/dashboard");
        } else {
          navigate("/");
        }
      }, 1000);
    } catch (err) {
      showToast("Unable to connect to server. Please try again later.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E3F2FD] via-[#F5F5F5] to-[#FFF9E6] px-4 py-8">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="text-[#FF9900]">Shefaaf</span>
              <span className="text-[#131921]">.com</span>
            </h1>
          </Link>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-lg border border-[#D5D9D9] overflow-hidden">
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-[#131921] to-[#232F3E]">
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Sign in to your account
            </h2>
            <p className="text-sm text-gray-300 mt-1">
              Welcome back! Please enter your details
            </p>
          </div>

          {/* Form */}
          <div className="p-6 md:p-8">
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#0F1111] mb-2"
                >
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-[#565959]" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="Enter your email"
                    className={`w-full pl-10 pr-4 py-3 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.email
                        ? "border-[#CC0C39] focus:border-[#CC0C39] bg-[#FFF5F5]"
                        : "border-[#D5D9D9] focus:border-[#FF9900] bg-white"
                    }`}
                  />
                </div>
                {errors.email && (
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-[#CC0C39]">
                    <AlertCircle size={14} />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-[#0F1111] mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-[#565959]" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: undefined });
                    }}
                    placeholder="Enter your password"
                    className={`w-full pl-10 pr-12 py-3 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.password
                        ? "border-[#CC0C39] focus:border-[#CC0C39] bg-[#FFF5F5]"
                        : "border-[#D5D9D9] focus:border-[#FF9900] bg-white"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#565959] hover:text-[#0F1111] transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-[#CC0C39]">
                    <AlertCircle size={14} />
                    <span>{errors.password}</span>
                  </div>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-[#D5D9D9] text-[#FF9900] focus:ring-2 focus:ring-[#FF9900]/20"
                  />
                  <span className="ml-2 text-[#565959] group-hover:text-[#0F1111] transition-colors">
                    Remember me
                  </span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[#0066C0] hover:text-[#C7511F] hover:underline font-medium transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-[#FFD814] to-[#F7CA00] hover:from-[#F7CA00] hover:to-[#F0B800] text-[#0F1111] text-sm font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#D5D9D9]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-[#565959] font-medium">
                  New to Shefaaf?
                </span>
              </div>
            </div>

            {/* Create Account Button */}
            <Link
              to="/register"
              className="block w-full py-3 px-4 bg-white hover:bg-[#F7F7F7] text-[#0F1111] text-sm font-semibold text-center rounded-lg border-2 border-[#D5D9D9] hover:border-[#131921] transition-all duration-300"
            >
              Create your Shefaaf account
            </Link>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#565959]">
            <Link to="/privacy" className="hover:text-[#C7511F] hover:underline transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-[#C7511F] hover:underline transition-colors">
              Terms of Use
            </Link>
            <span>•</span>
            <Link to="/help" className="hover:text-[#C7511F] hover:underline transition-colors">
              Help Center
            </Link>
          </div>
          <p className="text-xs text-[#565959] mt-3">
            © 2024-2025 Shefaaf.com, Inc. or its affiliates
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
