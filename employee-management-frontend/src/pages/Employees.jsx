import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getEmployees,
    searchEmployees,
    deleteEmployee,
    API_ROOT_URL
} from "../services/api";

function Employees() {

    const navigate = useNavigate();

    // =====================================================
    // STATE
    // =====================================================

    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(0);

    const [size] = useState(10);

    const [totalPages, setTotalPages] = useState(1);

    const [selectedEmployee, setSelectedEmployee] =
        useState(null);


    // =====================================================
    // LOAD EMPLOYEES
    // =====================================================

    useEffect(() => {

        let cancelled = false;

        const loadEmployees = async () => {

            try {

                setLoading(true);
                setError("");

                let result;

                // =================================================
                // NORMAL EMPLOYEE LIST
                // =================================================

                if (search.trim() === "") {

                    result = await getEmployees();

                }

                // =================================================
                // SEARCH EMPLOYEES
                // =================================================

                else {

                    result = await searchEmployees(
                        search,
                        page,
                        size,
                        "id",
                        "asc"
                    );

                }

                console.log(
                    "Employee API response:",
                    result
                );


                if (cancelled) {
                    return;
                }


                // =================================================
                // NORMAL RESPONSE
                // =================================================

                if (Array.isArray(result.data)) {

                    setEmployees(result.data);

                    setTotalPages(1);

                }

                // =================================================
                // PAGINATED RESPONSE
                // =================================================

                else if (
                    result.data &&
                    Array.isArray(result.data.content)
                ) {

                    setEmployees(
                        result.data.content
                    );

                    setTotalPages(
                        result.data.totalPages ||
                        Math.ceil(
                            (
                                result.data.totalElements ||
                                0
                            ) / size
                        ) ||
                        1
                    );

                }

                // =================================================
                // EMPTY / UNKNOWN RESPONSE
                // =================================================

                else {

                    setEmployees([]);

                    setTotalPages(1);

                }

            }

            catch (err) {

                if (!cancelled) {

                    console.error(
                        "Fetch employees error:",
                        err
                    );

                    setError(
                        err.message ||
                        "Unable to load employees."
                    );

                    setEmployees([]);

                    setTotalPages(1);

                }

            }

            finally {

                if (!cancelled) {

                    setLoading(false);

                }

            }

        };


        loadEmployees();


        return () => {

            cancelled = true;

        };

    }, [page, search, size]);


    // =====================================================
    // SEARCH
    // =====================================================

    const handleSearch = (event) => {

        setSearch(
            event.target.value
        );

        setPage(0);

    };


    // =====================================================
    // DELETE EMPLOYEE
    // =====================================================

    const handleDelete = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this employee?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setError("");

            setLoading(true);


            await deleteEmployee(id);


            alert(
                "Employee deleted successfully."
            );


            // =================================================
            // RELOAD DATA
            // =================================================

            let result;

            if (search.trim() === "") {

                result =
                    await getEmployees();

            }

            else {

                result =
                    await searchEmployees(
                        search,
                        page,
                        size,
                        "id",
                        "asc"
                    );

            }


            if (Array.isArray(result.data)) {

                setEmployees(
                    result.data
                );

                setTotalPages(1);

            }

            else if (
                result.data &&
                Array.isArray(
                    result.data.content
                )
            ) {

                setEmployees(
                    result.data.content
                );

                setTotalPages(
                    result.data.totalPages ||
                    Math.ceil(
                        (
                            result.data.totalElements ||
                            0
                        ) / size
                    ) ||
                    1
                );

            }


        }

        catch (err) {

            console.error(
                "Delete employee error:",
                err
            );

            setError(
                err.message ||
                "Unable to delete employee."
            );

        }

        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // REFRESH
    // =====================================================

    const refreshEmployees = async () => {

        try {

            setLoading(true);

            setError("");

            let result;


            if (search.trim() === "") {

                result =
                    await getEmployees();

            }

            else {

                result =
                    await searchEmployees(
                        search,
                        page,
                        size,
                        "id",
                        "asc"
                    );

            }


            if (Array.isArray(result.data)) {

                setEmployees(
                    result.data
                );

                setTotalPages(1);

            }

            else if (
                result.data &&
                Array.isArray(
                    result.data.content
                )
            ) {

                setEmployees(
                    result.data.content
                );

                setTotalPages(
                    result.data.totalPages ||
                    Math.ceil(
                        (
                            result.data.totalElements ||
                            0
                        ) / size
                    ) ||
                    1
                );

            }

        }

        catch (err) {

            console.error(
                "Refresh error:",
                err
            );

            setError(
                err.message ||
                "Unable to refresh employees."
            );

        }

        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // VIEW EMPLOYEE
    // =====================================================

    const viewEmployee = (employee) => {

        console.log(
            "Selected employee:",
            employee
        );

        setSelectedEmployee(
            employee
        );

    };


    // =====================================================
    // CLOSE MODAL
    // =====================================================

    const closeModal = () => {

        setSelectedEmployee(null);

    };


    // =====================================================
    // GET PHOTO URL
    // =====================================================

    const getPhotoUrl = (employee) => {

        if (!employee) {
            return null;
        }

        if (!employee.profilePhoto) {
            return null;
        }

        return `${API_ROOT_URL}/api/employees/${employee.id}/photo`;
    };


    // =====================================================
    // GET EMPLOYEE INITIAL
    // =====================================================

    const getEmployeeInitial = (employee) => {

        if (
            employee &&
            employee.fullName
        ) {

            return employee.fullName
                .charAt(0)
                .toUpperCase();

        }


        return "E";

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div>

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="page-header">

                <div>
                    <h1>Employees</h1>
                    <p>Manage all employees</p>
                </div>

                <div className="page-header-actions">

                    <button
                        className="btn btn-outline"
                        onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        className="btn btn-green"
                        onClick={() => navigate("/employees/add")}
                    >
                        Add Employee
                    </button>

                    <button
                        className="btn btn-blue"
                        onClick={refreshEmployees}
                        disabled={loading}
                    >
                        Refresh
                    </button>

                </div>

            </div>


            {/* =================================================
                SEARCH
            ================================================= */}

            <div className="card card-pad" style={{ marginBottom: "20px" }}>

                <input
                    type="text"
                    className="field-input"
                    value={search}
                    onChange={handleSearch}
                    placeholder="Search employee..."
                />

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
                LOADING
            ================================================= */}

            {loading && (
                <div className="text-muted" style={{ textAlign: "center", padding: "40px" }}>
                    Loading employees...
                </div>
            )}


            {/* =================================================
                EMPLOYEE TABLE
            ================================================= */}

            {!loading && (

                <div className="table-card">

                    <div className="table-scroll">

                        <table className="data-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Photo</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Department</th>
                                    <th>Designation</th>
                                    <th>Salary</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>


                            <tbody>

                                {employees.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="empty-row">
                                            No employees found.
                                        </td>
                                    </tr>
                                )}


                                {employees.map((employee) => {

                                    const photo = getPhotoUrl(employee);

                                    return (

                                        <tr key={employee.id}>

                                            <td>{employee.id}</td>

                                            <td>
                                                {photo ? (
                                                    <img
                                                        src={photo}
                                                        alt={employee.fullName || "Employee"}
                                                        className="avatar"
                                                    />
                                                ) : (
                                                    <div className="avatar-fallback">
                                                        {getEmployeeInitial(employee)}
                                                    </div>
                                                )}
                                            </td>

                                            <td>{employee.fullName || "-"}</td>

                                            <td>{employee.email || "-"}</td>

                                            <td>{employee.phone || "-"}</td>

                                            <td>
                                                {employee.department ? (
                                                    <span className="badge">{employee.department}</span>
                                                ) : "-"}
                                            </td>

                                            <td>{employee.designation || "-"}</td>

                                            <td>
                                                {employee.salary !== null &&
                                                employee.salary !== undefined
                                                    ? `₹ ${employee.salary}`
                                                    : "-"}
                                            </td>

                                            <td>
                                                <div className="row-actions">

                                                    <button
                                                        className="btn btn-sm btn-blue"
                                                        onClick={() => viewEmployee(employee)}
                                                    >
                                                        View
                                                    </button>

                                                    <button
                                                        className="btn btn-sm btn-amber"
                                                        onClick={() =>
                                                            navigate(`/employees/edit/${employee.id}`)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="btn btn-sm btn-red"
                                                        onClick={() => handleDelete(employee.id)}
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}


            {/* =================================================
                PAGINATION
            ================================================= */}

            {search.trim() !== "" && totalPages > 1 && (

                <div className="pagination">

                    <button
                        className="btn btn-outline btn-sm"
                        disabled={page === 0}
                        onClick={() => setPage((previousPage) => previousPage - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {page + 1} of {totalPages}
                    </span>

                    <button
                        className="btn btn-outline btn-sm"
                        disabled={page >= totalPages - 1}
                        onClick={() => setPage((previousPage) => previousPage + 1)}
                    >
                        Next
                    </button>

                </div>

            )}


            {/* =================================================
                EMPLOYEE DETAILS MODAL
            ================================================= */}

            {selectedEmployee && (

                <div className="modal-overlay" onClick={closeModal}>

                    <div
                        className="modal-card"
                        onClick={(event) => event.stopPropagation()}
                    >

                        <div className="modal-header">
                            <h2>Employee Details</h2>
                            <button className="modal-close" onClick={closeModal}>
                                &times;
                            </button>
                        </div>

                        {/* PHOTO */}

                        <div className="detail-photo-wrap">

                            {getPhotoUrl(selectedEmployee) ? (
                                <img
                                    src={getPhotoUrl(selectedEmployee)}
                                    alt={selectedEmployee.fullName || "Employee"}
                                    className="detail-photo"
                                />
                            ) : (
                                <div className="detail-photo-fallback">
                                    {getEmployeeInitial(selectedEmployee)}
                                </div>
                            )}

                        </div>

                        <h2 className="detail-name">
                            {selectedEmployee.fullName || "Employee"}
                        </h2>

                        {/* DETAILS */}

                        <div className="detail-list">

                            <DetailRow label="Employee ID" value={selectedEmployee.id} />
                            <DetailRow label="Full Name" value={selectedEmployee.fullName} />
                            <DetailRow label="Email" value={selectedEmployee.email} />
                            <DetailRow label="Phone" value={selectedEmployee.phone} />
                            <DetailRow label="Department" value={selectedEmployee.department} />
                            <DetailRow label="Designation" value={selectedEmployee.designation} />
                            <DetailRow
                                label="Salary"
                                value={
                                    selectedEmployee.salary !== null &&
                                    selectedEmployee.salary !== undefined
                                        ? `₹ ${selectedEmployee.salary}`
                                        : "-"
                                }
                            />
                            <DetailRow label="Joining Date" value={selectedEmployee.joiningDate} />
                            <DetailRow
                                label="Profile Photo"
                                value={selectedEmployee.profilePhoto ? "Uploaded" : "Not uploaded"}
                                last
                            />

                        </div>

                        {/* EDIT BUTTON */}

                        <button
                            className="btn btn-amber btn-block"
                            style={{ marginTop: "20px" }}
                            onClick={() => {
                                closeModal();
                                navigate(`/employees/edit/${selectedEmployee.id}`);
                            }}
                        >
                            Edit Employee
                        </button>

                        {/* CLOSE */}

                        <button
                            className="btn btn-outline btn-block"
                            style={{ marginTop: "10px" }}
                            onClick={closeModal}
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}

        </div>

    );

}


// =========================================================
// DETAIL ROW COMPONENT
// =========================================================

function DetailRow({ label, value }) {

    return (
        <div className="detail-row">
            <strong>{label}</strong>
            <span>{value || "-"}</span>
        </div>
    );

}


export default Employees;
