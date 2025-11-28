import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Toast from "../../components/Toast/Toast";
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  Eye, 
  EyeOff, 
  AlertCircle,
  CheckCircle,
  Home
} from "lucide-react";

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    address: "",
    city: "",
    pinCode: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<null | {
    message: string;
    type: "success" | "error";
  }>(null);
  const [loading, setLoading] = useState(false);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Username validation
    if (!form.username.trim()) {
      newErrors.username = "Full name is required";
    } else if (form.username.length < 3) {
      newErrors.username = "Name must be at least 3 characters";
    }

    // Email validation
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Confirm password validation
    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Phone validation (optional but if provided, validate)
    if (form.phoneNumber && !/^[0-9]{10}$/.test(form.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid 10-digit phone number";
    }

    // Pin code validation (optional but if provided, validate)
    if (form.pinCode && !/^[0-9]{6}$/.test(form.pinCode)) {
      newErrors.pinCode = "Please enter a valid 6-digit pin code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast("Please fix the errors in the form", "error");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5099/v1/User/Register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          phoneNumber: form.phoneNumber,
          address: form.address,
          city: form.city,
          pinCode: form.pinCode
        })
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        showToast(data.message || "Registration failed. Please try again.", "error");
        return;
      }

      showToast("Account created successfully! Redirecting to login...", "success");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      console.error(err);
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

      <div className="w-full max-w-2xl">
        {/* Logo Section */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="text-[#FF9900]">Shefaaf</span>
              <span className="text-[#131921]">.com</span>
            </h1>
          </Link>
        </div>

        {/* Registration Card */}
        <div className="bg-white rounded-lg shadow-lg border border-[#D5D9D9] overflow-hidden">
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-[#131921] to-[#232F3E]">
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Create your Shefaaf account
            </h2>
            <p className="text-sm text-gray-300 mt-1">
              Join us and start shopping premium Kashmir products
            </p>
          </div>

          {/* Form */}
          <div className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-[#0F1111] mb-2">
                  Full Name <span className="text-[#CC0C39]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-[#565959]" />
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full pl-10 pr-4 py-3 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.username
                        ? "border-[#CC0C39] focus:border-[#CC0C39] bg-[#FFF5F5]"
                        : "border-[#D5D9D9] focus:border-[#FF9900] bg-white"
                    }`}
                  />
                </div>
                {errors.username && (
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-[#CC0C39]">
                    <AlertCircle size={14} />
                    <span>{errors.username}</span>
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#0F1111] mb-2">
                  Email Address <span className="text-[#CC0C39]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-[#565959]" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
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

              {/* Password & Confirm Password */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-[#0F1111] mb-2">
                    Password <span className="text-[#CC0C39]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock size={18} className="text-[#565959]" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Min. 6 characters"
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

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-[#0F1111] mb-2">
                    Confirm Password <span className="text-[#CC0C39]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock size={18} className="text-[#565959]" />
                    </div>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter password"
                      className={`w-full pl-10 pr-12 py-3 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                        errors.confirmPassword
                          ? "border-[#CC0C39] focus:border-[#CC0C39] bg-[#FFF5F5]"
                          : "border-[#D5D9D9] focus:border-[#FF9900] bg-white"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#565959] hover:text-[#0F1111] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-[#CC0C39]">
                      <AlertCircle size={14} />
                      <span>{errors.confirmPassword}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Optional Details Header */}
              <div className="pt-4 border-t border-[#D5D9D9]">
                <h3 className="text-sm font-semibold text-[#0F1111] mb-4">
                  Additional Details (Optional)
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-[#565959] mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone size={18} className="text-[#565959]" />
                      </div>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        value={form.phoneNumber}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={`w-full pl-10 pr-4 py-3 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                          errors.phoneNumber
                            ? "border-[#CC0C39] focus:border-[#CC0C39] bg-[#FFF5F5]"
                            : "border-[#D5D9D9] focus:border-[#FF9900] bg-white"
                        }`}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <div className="flex items-center gap-1 mt-1.5 text-xs text-[#CC0C39]">
                        <AlertCircle size={14} />
                        <span>{errors.phoneNumber}</span>
                      </div>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-[#565959] mb-2">
                      City
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin size={18} className="text-[#565959]" />
                      </div>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="Enter your city"
                        className="w-full pl-10 pr-4 py-3 text-sm border-2 border-[#D5D9D9] rounded-lg focus:outline-none focus:border-[#FF9900] bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Pin Code */}
                <div className="mt-4">
                  <label htmlFor="pinCode" className="block text-sm font-medium text-[#565959] mb-2">
                    Pin Code
                  </label>
                  <input
                    id="pinCode"
                    name="pinCode"
                    type="text"
                    value={form.pinCode}
                    onChange={handleChange}
                    placeholder="6-digit pin code"
                    className={`w-full px-4 py-3 text-sm border-2 rounded-lg focus:outline-none transition-colors ${
                      errors.pinCode
                        ? "border-[#CC0C39] focus:border-[#CC0C39] bg-[#FFF5F5]"
                        : "border-[#D5D9D9] focus:border-[#FF9900] bg-white"
                    }`}
                  />
                  {errors.pinCode && (
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-[#CC0C39]">
                      <AlertCircle size={14} />
                      <span>{errors.pinCode}</span>
                    </div>
                  )}
                </div>

                {/* Address */}
                <div className="mt-4">
                  <label htmlFor="address" className="block text-sm font-medium text-[#565959] mb-2">
                    Address
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <Home size={18} className="text-[#565959]" />
                    </div>
                    <textarea
                      id="address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Enter your complete address"
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 text-sm border-2 border-[#D5D9D9] rounded-lg focus:outline-none focus:border-[#FF9900] bg-white transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="bg-[#F7F7F7] p-4 rounded-lg border border-[#D5D9D9]">
                <p className="text-xs text-[#565959] leading-relaxed">
                  By creating an account, you agree to Shefaaf's{" "}
                  <Link to="/terms" className="text-[#0066C0] hover:text-[#C7511F] hover:underline">
                    Conditions of Use
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-[#0066C0] hover:text-[#C7511F] hover:underline">
                    Privacy Notice
                  </Link>
                  .
                </p>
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
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    <span>Create Account</span>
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
                  Already have an account?
                </span>
              </div>
            </div>

            {/* Sign In Link */}
            <Link
              to="/login"
              className="block w-full py-3 px-4 bg-white hover:bg-[#F7F7F7] text-[#0F1111] text-sm font-semibold text-center rounded-lg border-2 border-[#D5D9D9] hover:border-[#131921] transition-all duration-300"
            >
              Sign in to your account
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-[#565959]">
            © 2024-2025 Shefaaf.com, Inc. or its affiliates
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
