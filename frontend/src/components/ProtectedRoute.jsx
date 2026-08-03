import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (user === null) {
        return (
            <div className="min-h-screen flex items-center justify-center" data-testid="auth-loading">
                <Loader2 className="w-8 h-8 text-teal-700 animate-spin" />
            </div>
        );
    }
    if (user === false) return <Navigate to="/admin" replace state={{ from: location }} />;
    return children;
};

export default ProtectedRoute;
