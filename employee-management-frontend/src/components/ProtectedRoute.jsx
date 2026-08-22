import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const ProtectedRoute = () => {
    const { token } = useAuth();
    const location = useLocation();

    // User is not logged in
    if (!token) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location.pathname
                }}
            />
        );
    }

    // User is logged in
    return <Outlet />;
};

export default ProtectedRoute;