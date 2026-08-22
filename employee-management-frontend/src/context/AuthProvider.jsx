import { useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {

    // =====================================================
    // TOKEN
    // =====================================================

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    // =====================================================
    // USERNAME
    // =====================================================

    const [username, setUsername] = useState(
        localStorage.getItem("username")
    );

    // =====================================================
    // ROLE
    // =====================================================

    const [role, setRole] = useState(
        localStorage.getItem("role")
    );

    // =====================================================
    // LOGIN
    // =====================================================

    const login = (loginData) => {

        if (!loginData) {
            console.error("Login data is missing");
            return;
        }

        const newToken = loginData.token;
        const newUsername = loginData.username;
        const newRole = loginData.role;

        // -------------------------------------------------
        // Validate token
        // -------------------------------------------------

        if (!newToken) {
            console.error("JWT token is missing");
            return;
        }

        // -------------------------------------------------
        // Store authentication information
        // -------------------------------------------------

        localStorage.setItem(
            "token",
            newToken
        );

        if (newUsername) {
            localStorage.setItem(
                "username",
                newUsername
            );
        }

        if (newRole) {
            localStorage.setItem(
                "role",
                newRole
            );
        }

        // -------------------------------------------------
        // Update React state
        // -------------------------------------------------

        setToken(newToken);
        setUsername(newUsername || null);
        setRole(newRole || null);
    };

    // =====================================================
    // LOGOUT
    // =====================================================

    const logout = () => {

        // -------------------------------------------------
        // Remove JWT
        // -------------------------------------------------

        localStorage.removeItem("token");

        // -------------------------------------------------
        // Remove username
        // -------------------------------------------------

        localStorage.removeItem("username");

        // -------------------------------------------------
        // Remove role
        // -------------------------------------------------

        localStorage.removeItem("role");

        // -------------------------------------------------
        // Clear React state
        // -------------------------------------------------

        setToken(null);
        setUsername(null);
        setRole(null);
    };

    // =====================================================
    // AUTH CONTEXT
    // =====================================================

    return (
        <AuthContext.Provider
            value={{
                token,
                username,
                role,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};