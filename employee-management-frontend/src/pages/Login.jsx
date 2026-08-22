import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../services/api";
import { useAuth } from "../context/useAuth";

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();

    const navigate = useNavigate();

    // =====================================================
    // LOGIN SUBMIT
    // =====================================================

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");

        // -------------------------------------------------
        // VALIDATION
        // -------------------------------------------------

        if (!username.trim()) {

            setError(
                "Username is required"
            );

            return;
        }

        if (!password.trim()) {

            setError(
                "Password is required"
            );

            return;
        }

        try {

            setLoading(true);

            console.log(
                "Attempting login for:",
                username
            );

            // -------------------------------------------------
            // CALL BACKEND
            // -------------------------------------------------

            const response = await loginUser(
                username,
                password
            );

            console.log(
                "Login API response:",
                response
            );

            // -------------------------------------------------
            // YOUR BACKEND ApiResponse STRUCTURE
            //
            // {
            //     success: true,
            //     message: "...",
            //     data: {
            //         token: "...",
            //         username: "...",
            //         role: "ROLE_ADMIN"
            //     }
            // }
            // -------------------------------------------------

            if (!response) {

                throw new Error(
                    "Empty response from server"
                );
            }

            const loginData = response.data;

            if (!loginData) {

                throw new Error(
                    "Login data not found in server response"
                );
            }

            if (!loginData.token) {

                throw new Error(
                    "JWT token was not returned by server"
                );
            }

            // -------------------------------------------------
            // SAVE LOGIN INFORMATION
            // -------------------------------------------------

            login(loginData);

            console.log(
                "Login successful"
            );

            console.log(
                "Username:",
                loginData.username
            );

            console.log(
                "Role:",
                loginData.role
            );

            // -------------------------------------------------
            // GO TO DASHBOARD
            // -------------------------------------------------

            navigate(
                "/dashboard",
                { replace: true }
            );

        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            setError(
                error.message ||
                "Invalid username or password"
            );

        } finally {

            setLoading(false);
        }
    };

    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="login-page">

            <div className="login-card">

                <div className="login-brand">
                    <div className="login-brand-mark">EM</div>
                    <h1 className="login-title">
                        Employee Management System
                    </h1>
                    <p className="login-subtitle">
                        Sign in to your account to continue
                    </p>
                </div>

                {/* ERROR */}

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                {/* FORM */}

                <form onSubmit={handleSubmit}>

                    {/* USERNAME */}

                    <div className="field-group">

                        <label className="field-label">
                            Username
                        </label>

                        <input
                            type="text"
                            className="field-input"
                            value={username}
                            onChange={(event) =>
                                setUsername(
                                    event.target.value
                                )
                            }
                            placeholder="Enter username"
                            disabled={loading}
                        />

                    </div>

                    {/* PASSWORD */}

                    <div className="field-group">

                        <label className="field-label">
                            Password
                        </label>

                        <input
                            type="password"
                            className="field-input"
                            value={password}
                            onChange={(event) =>
                                setPassword(
                                    event.target.value
                                )
                            }
                            placeholder="Enter password"
                            disabled={loading}
                        />

                    </div>

                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                        style={{ marginTop: "6px", padding: "12px 18px" }}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login"
                        }

                    </button>

                </form>

            </div>

        </div>
    );
};

export default Login;
