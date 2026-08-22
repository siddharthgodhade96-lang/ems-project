import { useEffect, useState } from "react";

import {
    getDepartments,
    addDepartment,
    updateDepartment,
    deleteDepartment
} from "../services/api";

const Departments = () => {

    // =====================================================
    // STATE
    // =====================================================

    const [departments, setDepartments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    // Add form
    const [departmentName, setDepartmentName] = useState("");
    const [location, setLocation] = useState("");

    // Edit form
    const [editingId, setEditingId] = useState(null);
    const [editDepartmentName, setEditDepartmentName] = useState("");
    const [editLocation, setEditLocation] = useState("");


    // =====================================================
    // LOAD DEPARTMENTS WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        let cancelled = false;

        const loadDepartments = async () => {

            try {

                const response = await getDepartments();

                if (!cancelled) {

                    setDepartments(response.data || []);

                    setError("");

                }

            } catch (error) {

                if (!cancelled) {

                    setError(
                        error.message ||
                        "Failed to load departments"
                    );

                }

            } finally {

                if (!cancelled) {

                    setLoading(false);

                }

            }
        };

        loadDepartments();

        return () => {
            cancelled = true;
        };

    }, []);


    // =====================================================
    // FETCH / REFRESH DEPARTMENTS
    // =====================================================

    const fetchDepartments = async () => {

        try {

            setLoading(true);

            setError("");

            setSuccess("");

            const response = await getDepartments();

            setDepartments(response.data || []);

        } catch (error) {

            setError(
                error.message ||
                "Failed to load departments"
            );

        } finally {

            setLoading(false);

        }
    };


    // =====================================================
    // ADD DEPARTMENT
    // =====================================================

    const handleAddDepartment = async (event) => {

        event.preventDefault();

        setError("");

        setSuccess("");


        // Validation

        if (!departmentName.trim()) {

            setError("Department name is required.");

            return;
        }


        if (!location.trim()) {

            setError("Location is required.");

            return;
        }


        try {

            const department = {

                departmentName:
                    departmentName.trim(),

                location:
                    location.trim()

            };


            await addDepartment(department);


            // Clear form

            setDepartmentName("");

            setLocation("");


            // Show success

            setSuccess(
                "Department added successfully."
            );


            // Reload departments

            await fetchDepartments();

        } catch (error) {

            setError(
                error.message ||
                "Failed to add department"
            );

        }
    };


    // =====================================================
    // START EDITING
    // =====================================================

    const handleEdit = (department) => {

        setEditingId(department.id);

        setEditDepartmentName(
            department.departmentName || ""
        );

        setEditLocation(
            department.location || ""
        );

        setError("");

        setSuccess("");
    };


    // =====================================================
    // CANCEL EDIT
    // =====================================================

    const handleCancelEdit = () => {

        setEditingId(null);

        setEditDepartmentName("");

        setEditLocation("");

        setError("");

    };


    // =====================================================
    // UPDATE DEPARTMENT
    // =====================================================

    const handleUpdateDepartment = async (event) => {

        event.preventDefault();

        setError("");

        setSuccess("");


        if (!editDepartmentName.trim()) {

            setError(
                "Department name is required."
            );

            return;
        }


        if (!editLocation.trim()) {

            setError(
                "Location is required."
            );

            return;
        }


        try {

            const department = {

                departmentName:
                    editDepartmentName.trim(),

                location:
                    editLocation.trim()

            };


            await updateDepartment(
                editingId,
                department
            );


            setSuccess(
                "Department updated successfully."
            );


            // Exit edit mode

            setEditingId(null);

            setEditDepartmentName("");

            setEditLocation("");


            // Reload departments

            await fetchDepartments();

        } catch (error) {

            setError(
                error.message ||
                "Failed to update department"
            );

        }
    };


    // =====================================================
    // DELETE DEPARTMENT
    // =====================================================

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this department?"
        );


        if (!confirmed) {

            return;

        }


        try {

            setError("");

            setSuccess("");


            await deleteDepartment(id);


            setSuccess(
                "Department deleted successfully."
            );


            // Reload departments

            await fetchDepartments();

        } catch (error) {

            setError(
                error.message ||
                "Failed to delete department"
            );

        }
    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (
            <div className="text-muted" style={{ padding: "60px", textAlign: "center" }}>
                Loading departments...
            </div>
        );

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div>

            <div className="page-header">
                <div>
                    <h1>Department Management</h1>
                    <p>Manage departments across your organization.</p>
                </div>
            </div>

            {/* =================================================
                SUCCESS MESSAGE
            ================================================= */}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}


            {/* =================================================
                ERROR MESSAGE
            ================================================= */}

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}


            {/* =================================================
                ADD DEPARTMENT
            ================================================= */}

            <div className="card card-pad" style={{ marginBottom: "22px" }}>

                <h2 style={{ marginBottom: "18px" }}>Add Department</h2>

                <form
                    onSubmit={handleAddDepartment}
                    style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
                >

                    <input
                        type="text"
                        placeholder="Department Name"
                        className="field-input"
                        style={{ flex: "1 1 220px" }}
                        value={departmentName}
                        onChange={(event) => setDepartmentName(event.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        className="field-input"
                        style={{ flex: "1 1 220px" }}
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                    />

                    <button type="submit" className="btn btn-green">
                        Add Department
                    </button>

                </form>

            </div>


            {/* =================================================
                REFRESH BUTTON
            ================================================= */}

            <button
                className="btn btn-blue"
                onClick={fetchDepartments}
                style={{ marginBottom: "20px" }}
            >
                Refresh Departments
            </button>


            {/* =================================================
                DEPARTMENT TABLE
            ================================================= */}

            {departments.length === 0 ? (

                <div className="table-card">
                    <p className="text-muted" style={{ padding: "40px", textAlign: "center" }}>
                        No departments found.
                    </p>
                </div>

            ) : (

                <div className="table-card">
                    <div className="table-scroll">
                        <table className="data-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Department Name</th>
                                    <th>Location</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>


                            <tbody>

                                {departments.map((department) => (

                                    <tr key={department.id}>

                                        <td>{department.id}</td>

                                        <td>
                                            {editingId === department.id ? (
                                                <input
                                                    type="text"
                                                    className="field-input"
                                                    value={editDepartmentName}
                                                    onChange={(event) =>
                                                        setEditDepartmentName(event.target.value)
                                                    }
                                                />
                                            ) : (
                                                department.departmentName
                                            )}
                                        </td>

                                        <td>
                                            {editingId === department.id ? (
                                                <input
                                                    type="text"
                                                    className="field-input"
                                                    value={editLocation}
                                                    onChange={(event) =>
                                                        setEditLocation(event.target.value)
                                                    }
                                                />
                                            ) : (
                                                department.location
                                            )}
                                        </td>

                                        <td>
                                            {editingId === department.id ? (
                                                <div className="row-actions">
                                                    <button
                                                        className="btn btn-sm btn-green"
                                                        onClick={handleUpdateDepartment}
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-outline"
                                                        onClick={handleCancelEdit}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="row-actions">
                                                    <button
                                                        className="btn btn-sm btn-amber"
                                                        onClick={() => handleEdit(department)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-red"
                                                        onClick={() => handleDelete(department.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>
                    </div>
                </div>

            )}

        </div>

    );

};

export default Departments;
