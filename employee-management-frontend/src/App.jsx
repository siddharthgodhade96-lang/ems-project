import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import Departments from "./pages/Departments";
import EditEmployee from "./pages/EditEmployee";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import AppLayout from "./components/AppLayout";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* =====================================================
                    PUBLIC ROUTES
                ===================================================== */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* =====================================================
                    PROTECTED ROUTES
                    LOGIN REQUIRED
                ===================================================== */}

                <Route element={<ProtectedRoute />}>

                    <Route element={<AppLayout />}>

                        {/* DASHBOARD */}

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        {/* EMPLOYEE LIST */}

                        <Route
                            path="/employees"
                            element={<Employees />}
                        />

                        {/* =================================================
                            ADMIN ONLY ROUTES
                        ================================================= */}

                        <Route
                            element={
                                <RoleRoute
                                    allowedRoles={["ROLE_ADMIN"]}
                                />
                            }
                        >

                            {/* ADD EMPLOYEE */}

                            <Route
                                path="/employees/add"
                                element={<AddEmployee />}
                            />

                            {/* DEPARTMENTS */}

                            <Route
                                path="/departments"
                                element={<Departments />}
                            />

                            {/* EDIT EMPLOYEE */}

                            <Route
                                path="/employees/edit/:id"
                                element={<EditEmployee />}
                            />

                        </Route>

                    </Route>

                </Route>

                {/* =====================================================
                    DEFAULT ROUTE
                ===================================================== */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

                {/* =====================================================
                    UNKNOWN URL
                ===================================================== */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;