import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const RoleRoute = ({ allowedRoles = [] }) => {
    const { token, role } = useAuth();

    // Not logged in
    if (!token) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    // Normalize role
    const userRole = role
        ? role.toUpperCase()
        : "";

    // Check whether user's role is allowed
    const hasPermission = allowedRoles.some(
        (allowedRole) =>
            allowedRole.toUpperCase() === userRole
    );

    // Logged in but does not have permission
    if (!hasPermission) {
        return (
            <Navigate
                to="/dashboard"
                replace
            />
        );
    }

    // User has permission
    return <Outlet />;
};

export default RoleRoute;