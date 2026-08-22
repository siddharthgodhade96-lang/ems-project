import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";
import { getDashboard } from "../services/api";

// ============================================================
// STAT CARD
// IMPORTANT:
// This component is outside Dashboard()
// ============================================================

const StatCard = ({ title, value, description, color }) => {
    return (
        <div className="stat-card" style={{ "--stat-color": color }}>
            <p className="stat-card-title">{title}</p>
            <h2 className="stat-card-value">{value}</h2>
            <p className="stat-card-desc">{description}</p>
        </div>
    );
};

// ============================================================
// DASHBOARD COMPONENT
// ============================================================

function Dashboard() {
    const navigate = useNavigate();

    const {
        username,
    } = useAuth();

    // ========================================================
    // DASHBOARD STATE
    // ========================================================

    const [dashboard, setDashboard] = useState({
        totalEmployees: 0,
        totalDepartments: 0,
        totalUsers: 0,
        totalAdmins: 0,
        averageSalary: 0,
        highestSalary: 0,
        lowestSalary: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ========================================================
    // FETCH DASHBOARD
    // ========================================================

    const fetchDashboard = async () => {
        try {
            setError("");

            const result = await getDashboard();

            console.log("Dashboard API Response:", result);

            // Backend response:
            //
            // {
            //     success: true,
            //     message: "...",
            //     data: {
            //         totalEmployees: 1,
            //         totalDepartments: 1,
            //         totalUsers: 1,
            //         totalAdmins: 2,
            //         averageSalary: 50000,
            //         highestSalary: 50000,
            //         lowestSalary: 50000
            //     }
            // }

            if (result && result.data) {
                setDashboard({
                    totalEmployees:
                        result.data.totalEmployees ?? 0,

                    totalDepartments:
                        result.data.totalDepartments ?? 0,

                    totalUsers:
                        result.data.totalUsers ?? 0,

                    totalAdmins:
                        result.data.totalAdmins ?? 0,

                    averageSalary:
                        result.data.averageSalary ?? 0,

                    highestSalary:
                        result.data.highestSalary ?? 0,

                    lowestSalary:
                        result.data.lowestSalary ?? 0,
                });
            } else {
                setError("Dashboard data not found.");
            }

        } catch (err) {
            console.error("Dashboard Error:", err);

            setError(
                err.message ||
                "Unable to load dashboard."
            );

        } finally {
            setLoading(false);
        }
    };

    // ========================================================
    // LOAD DASHBOARD WHEN PAGE OPENS
    // ========================================================

    useEffect(() => {
        let cancelled = false;

        const loadDashboard = async () => {
            try {
                setError("");

                const result = await getDashboard();

                console.log(
                    "Dashboard API Response:",
                    result
                );

                if (!cancelled && result && result.data) {
                    setDashboard({
                        totalEmployees:
                            result.data.totalEmployees ?? 0,

                        totalDepartments:
                            result.data.totalDepartments ?? 0,

                        totalUsers:
                            result.data.totalUsers ?? 0,

                        totalAdmins:
                            result.data.totalAdmins ?? 0,

                        averageSalary:
                            result.data.averageSalary ?? 0,

                        highestSalary:
                            result.data.highestSalary ?? 0,

                        lowestSalary:
                            result.data.lowestSalary ?? 0,
                    });

                    setError("");
                }

            } catch (err) {
                console.error(
                    "Dashboard Error:",
                    err
                );

                if (!cancelled) {
                    setError(
                        err.message ||
                        "Unable to load dashboard."
                    );
                }

            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadDashboard();

        return () => {
            cancelled = true;
        };

    }, []);

    // ========================================================
    // REFRESH DASHBOARD
    // ========================================================

    const handleRefresh = async () => {
        setLoading(true);
        await fetchDashboard();
    };

    // ========================================================
    // FORMAT SALARY
    // ========================================================

    const formatSalary = (salary) => {
        return Number(salary || 0).toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 2,
            }
        );
    };

    // ========================================================
    // LOADING SCREEN
    // ========================================================

    if (loading) {
        return (
            <div className="text-muted" style={{ padding: "60px", textAlign: "center" }}>
                Loading dashboard...
            </div>
        );
    }

    // ========================================================
    // DASHBOARD UI
    // ========================================================

    return (
        <div>

            {/* =================================================
                WELCOME + ACTIONS
            ================================================= */}

            <div className="page-header">

                <div>
                    <h1>Welcome, {username || "Admin"}!</h1>
                    <p>Here is an overview of your employee management system.</p>
                </div>

                <div className="page-header-actions">

                    <button
                        className="btn btn-blue"
                        onClick={() => navigate("/employees")}
                    >
                        View Employees
                    </button>

                    <button
                        className="btn btn-green"
                        onClick={() => navigate("/employees/add")}
                    >
                        Add Employee
                    </button>

                    <button
                        className="btn btn-purple"
                        onClick={() => navigate("/departments")}
                    >
                        Manage Departments
                    </button>

                    <button
                        className="btn btn-outline"
                        onClick={handleRefresh}
                    >
                        Refresh Dashboard
                    </button>

                </div>

            </div>

            {/* =================================================
                ERROR
            ================================================= */}

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            {/* =================================================
                MAIN STATISTICS
            ================================================= */}

            <div className="stat-grid">

                <StatCard
                    title="Total Employees"
                    value={dashboard.totalEmployees}
                    description="Employees in the system"
                    color="var(--accent-blue)"
                />

                <StatCard
                    title="Total Departments"
                    value={dashboard.totalDepartments}
                    description="Departments available"
                    color="var(--accent-purple)"
                />

                <StatCard
                    title="Total Users"
                    value={dashboard.totalUsers}
                    description="Registered users"
                    color="var(--accent-green)"
                />

                <StatCard
                    title="Total Admins"
                    value={dashboard.totalAdmins}
                    description="Administrator accounts"
                    color="var(--accent-amber)"
                />

            </div>

            {/* =================================================
                SALARY SECTION
            ================================================= */}

            <h2 className="section-title">Salary Statistics</h2>

            <div className="stat-grid">

                <StatCard
                    title="Average Salary"
                    value={formatSalary(dashboard.averageSalary)}
                    description="Average employee salary"
                    color="var(--accent-blue)"
                />

                <StatCard
                    title="Highest Salary"
                    value={formatSalary(dashboard.highestSalary)}
                    description="Highest employee salary"
                    color="var(--accent-green)"
                />

                <StatCard
                    title="Lowest Salary"
                    value={formatSalary(dashboard.lowestSalary)}
                    description="Lowest employee salary"
                    color="var(--accent-amber)"
                />

            </div>

        </div>
    );
}

export default Dashboard;
