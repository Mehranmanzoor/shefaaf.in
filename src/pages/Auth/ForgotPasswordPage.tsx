import React, { useState } from "react";
import { Link } from "react-router-dom";
import Toast from "../../components/Toast/Toast";
import { Mail, AlertCircle, ArrowLeft, Send, CheckCircle, Lock } from "lucide-react";

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState<null | {
    message: string;
    type: "success" | "error";
  }>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [emailSent, setEmailSent] = useState(false);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const validateEmail = () => {
    const newErrors: { email?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail()) {
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const res = await fetch("http://localhost:5099/v1/User/Forgot-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eMail: email })
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        showToast(data.message || "Failed to send reset link. Please try again.", "error");
        return;
      }

      // Show success state
      setEmailSent(true);
      showToast("Password reset link sent successfully!", "success");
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

        {/* Password Reset Card */}
        <div className="bg-white rounded-lg shadow-lg border border-[#D5D9D9] overflow-hidden">
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-[#131921] to-[#232F3E]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-full">
                <Lock size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  Password Assistance
                </h2>
                <p className="text-sm text-gray-300 mt-1">
                  Reset your account password
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {!emailSent ? (
              <>
                {/* Instructions */}
                <div className="mb-6 p-4 bg-[#F7F7F7] rounded-lg border border-[#D5D9D9]">
                  <p className="text-sm text-[#0F1111] leading-relaxed">
                    Enter the email address associated with your Shefaaf account. 
                    We'll send you a secure link to reset your password.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email Field */}
                  <div>
                    <label 
                      htmlFor="email" 
                      className="block text-sm font-semibold text-[#0F1111] mb-2"
                    >
                      Email Address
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
                        placeholder="Enter your registered email"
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
                        <span>Sending link...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Reset Link</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Security Note */}
                <div className="mt-6 p-3 bg-[#FFF9E6] rounded-lg border border-[#FFE5B4]">
                  <p className="text-xs text-[#7A5C1D] leading-relaxed">
                    <strong>Security Note:</strong> For your protection, the reset link 
                    will expire in 1 hour. If you don't receive the email within a few 
                    minutes, please check your spam folder.
                  </p>
                </div>
              </>
            ) : (
              // Success State
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-[#067D62]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-[#067D62]" />
                </div>
                <h3 className="text-lg font-bold text-[#0F1111] mb-2">
                  Check Your Email
                </h3>
                <p className="text-sm text-[#565959] mb-4 leading-relaxed">
                  We've sent a password reset link to:
                </p>
                <p className="text-sm font-semibold text-[#0F1111] bg-[#F7F7F7] px-4 py-2 rounded-lg border border-[#D5D9D9] inline-block mb-6">
                  {email}
                </p>
                <div className="space-y-3 text-sm text-[#565959] text-left bg-[#F7F7F7] p-4 rounded-lg">
                  <p className="flex items-start gap-2">
                    <span className="text-[#067D62] font-bold">1.</span>
                    <span>Click the link in the email to reset your password</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-[#067D62] font-bold">2.</span>
                    <span>The link will expire in 1 hour for security</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-[#067D62] font-bold">3.</span>
                    <span>Check your spam folder if you don't see it</span>
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEmailSent(false);
                    setEmail("");
                  }}
                  className="mt-6 text-sm text-[#0066C0] hover:text-[#C7511F] hover:underline font-medium transition-colors"
                >
                  Didn't receive the email? Try again
                </button>
              </div>
            )}

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#D5D9D9]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-[#565959] font-medium">
                  or
                </span>
              </div>
            </div>

            {/* Back to Login Link */}
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-white hover:bg-[#F7F7F7] text-[#0F1111] text-sm font-semibold text-center rounded-lg border-2 border-[#D5D9D9] hover:border-[#131921] transition-all duration-300"
            >
              <ArrowLeft size={18} />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>

        {/* Additional Help */}
        <div className="mt-6 text-center">
          <p className="text-sm text-[#565959] mb-2">Need more help?</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#565959]">
            <Link to="/help" className="hover:text-[#C7511F] hover:underline transition-colors">
              Contact Support
            </Link>
            <span>•</span>
            <Link to="/register" className="hover:text-[#C7511F] hover:underline transition-colors">
              Create New Account
            </Link>
          </div>
          <p className="text-xs text-[#565959] mt-4">
            © 2024-2025 Shefaaf.com, Inc. or its affiliates
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
