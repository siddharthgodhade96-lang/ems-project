import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";

// =========================================================
// ICONS (inline SVG, no extra dependency)
// =========================================================

const DashboardIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </svg>
);

const EmployeesIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const AddIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v8M8 12h8" />
    </svg>
);

const DepartmentIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-6h6v6" />
        <path d="M3 11h18" />
    </svg>
);

const LogoutIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <path d="M16 17l5-5-5-5" />
        <path d="M21 12H9" />
    </svg>
);

// =========================================================
// PAGE META — title / subtitle shown in the topbar
// =========================================================

const PAGE_META = {
    "/dashboard": {
        title: "Dashboard",
        subtitle: "Overview of your employee management system",
    },
    "/employees": {
        title: "Employees",
        subtitle: "Manage all employees",
    },
    "/employees/add": {
        title: "Add Employee",
        subtitle: "Create a new employee record",
    },
    "/departments": {
        title: "Departments",
        subtitle: "Manage company departments",
    },
};

const getPageMeta = (pathname) => {

    if (PAGE_META[pathname]) {
        return PAGE_META[pathname];
    }

    if (pathname.startsWith("/employees/edit")) {
        return {
            title: "Edit Employee",
            subtitle: "Update employee information",
        };
    }

    return { title: "Employee Management System", subtitle: "" };
};

// =========================================================
// APP LAYOUT
// =========================================================

const AppLayout = () => {

    const { username, role, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const isAdmin = (role || "").toUpperCase() === "ROLE_ADMIN";

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const isActive = (path) => {
        if (path === "/employees") {
            return (
                location.pathname === "/employees" ||
                location.pathname.startsWith("/employees/edit")
            );
        }
        return location.pathname === path;
    };

    const userInitial = username ? username.charAt(0).toUpperCase() : "U";
    const meta = getPageMeta(location.pathname);

    return (
        <div className="app-shell">

            {/* ============================================
                SIDEBAR
            ============================================ */}

            <aside className="sidebar">

                <div className="sidebar-brand">
                    <div className="sidebar-brand-mark">EM</div>
                    <div className="sidebar-brand-text">
                        EMS
                        <span>Employee Management</span>
                    </div>
                </div>

                <nav className="sidebar-nav">

                    <span className="sidebar-section-label">Main</span>

                    <button
                        className={`sidebar-link ${isActive("/dashboard") ? "active" : ""}`}
                        onClick={() => navigate("/dashboard")}
                    >
                        <DashboardIcon />
                        Dashboard
                    </button>

                    <button
                        className={`sidebar-link ${isActive("/employees") ? "active" : ""}`}
                        onClick={() => navigate("/employees")}
                    >
                        <EmployeesIcon />
                        Employees
                    </button>

                    {isAdmin && (
                        <>
                            <span className="sidebar-section-label">Admin</span>

                            <button
                                className={`sidebar-link ${isActive("/employees/add") ? "active" : ""}`}
                                onClick={() => navigate("/employees/add")}
                            >
                                <AddIcon />
                                Add Employee
                            </button>

                            <button
                                className={`sidebar-link ${isActive("/departments") ? "active" : ""}`}
                                onClick={() => navigate("/departments")}
                            >
                                <DepartmentIcon />
                                Departments
                            </button>
                        </>
                    )}

                </nav>

                <div className="sidebar-footer">

                    <div className="sidebar-user">
                        <div className="sidebar-user-avatar">{userInitial}</div>
                        <div className="sidebar-user-info">
                            <div className="sidebar-user-name">{username || "User"}</div>
                            <div className="sidebar-user-role">
                                {isAdmin ? "Administrator" : "Employee"}
                            </div>
                        </div>
                    </div>

                    <button
                        className="btn btn-outline btn-block btn-sm"
                        onClick={handleLogout}
                    >
                        <LogoutIcon />
                        Logout
                    </button>

                </div>

            </aside>

            {/* ============================================
                MAIN
            ============================================ */}

            <div className="app-main">

                <header className="app-topbar">
                    <div>
                        <div className="app-topbar-title">{meta.title}</div>
                        {meta.subtitle && (
                            <div className="app-topbar-subtitle">{meta.subtitle}</div>
                        )}
                    </div>
                </header>

                <main className="app-content">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default AppLayout;
