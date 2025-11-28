import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AlertCircle } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireAdmin = false 
}) => {
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    checkAuthorization();
  }, []);

  const checkAuthorization = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Check if user is logged in
    if (!token) {
      setIsAuthorized(false);
      setIsChecking(false);
      return;
    }

    // Check if admin access is required
    if (requireAdmin) {
      const isAdmin = role === "Admin" || role === "1" || role?.toLowerCase() === "admin";
      setIsAuthorized(isAdmin);
    } else {
      setIsAuthorized(true);
    }

    setIsChecking(false);
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#FF9900] mx-auto mb-4"></div>
          <p className="text-[#565959]">Verifying access...</p>
        </div>
      </div>
    );
  }

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Not logged in - redirect to login
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but not admin - show access denied
  if (requireAdmin && !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E3F2FD] via-[#F5F5F5] to-[#FFF9E6] px-4">
        <div className="bg-white rounded-lg shadow-lg border border-[#D5D9D9] p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <AlertCircle className="mx-auto text-[#CC0C39]" size={64} />
          </div>
          <h2 className="text-2xl font-bold text-[#0F1111] mb-4">
            Access Denied
          </h2>
          <p className="text-[#565959] mb-6">
            You don't have permission to access the admin panel. Only administrators can view this page.
          </p>
          <div className="space-y-3">
            <p className="text-sm text-[#565959]">
              Your Role: <span className="font-semibold text-[#0F1111]">{role}</span>
            </p>
            <button
              onClick={() => window.history.back()}
              className="w-full py-3 px-4 bg-gradient-to-r from-[#FFD814] to-[#F7CA00] hover:from-[#F7CA00] hover:to-[#F0B800] text-[#0F1111] font-bold rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Go Back
            </button>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
              className="w-full py-3 px-4 bg-white hover:bg-[#F7F7F7] text-[#0F1111] font-semibold rounded-lg border-2 border-[#D5D9D9] hover:border-[#131921] transition-all"
            >
              Logout & Login as Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authorized - render children
  return <>{children}</>;
};

export default ProtectedRoute;
