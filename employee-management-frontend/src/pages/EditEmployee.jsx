import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getEmployeeById,
    updateEmployee,
    uploadEmployeePhoto,
    API_ROOT_URL
} from "../services/api";

function EditEmployee() {

    const navigate = useNavigate();

    const { id } = useParams();

    // =====================================================
    // EMPLOYEE STATE
    // =====================================================

    const [employee, setEmployee] = useState(null);

    // =====================================================
    // FORM STATE
    // =====================================================

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        salary: "",
        designation: "",
        joiningDate: "",
        departmentId: ""
    });

    // =====================================================
    // PHOTO STATE
    // =====================================================

    const [selectedPhoto, setSelectedPhoto] = useState(null);

    const [photoPreview, setPhotoPreview] = useState("");

    // =====================================================
    // OTHER STATES
    // =====================================================

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    // =====================================================
    // GET EMPLOYEE
    // =====================================================

    useEffect(() => {

        let cancelled = false;

        const loadEmployee = async () => {

            try {

                setLoading(true);

                setError("");

                // -----------------------------------------
                // CHECK ID
                // -----------------------------------------

                if (!id) {

                    throw new Error(
                        "Employee ID is missing."
                    );

                }

                console.log(
                    "Loading employee ID:",
                    id
                );

                // -----------------------------------------
                // API CALL
                // -----------------------------------------

                const response =
                    await getEmployeeById(id);

                console.log(
                    "Employee API response:",
                    response
                );

                if (cancelled) {
                    return;
                }

                // -----------------------------------------
                // GET DATA
                // -----------------------------------------

                const data =
                    response?.data || response;

                if (!data) {

                    throw new Error(
                        "Employee data not found."
                    );

                }

                // -----------------------------------------
                // SAVE EMPLOYEE
                // -----------------------------------------

                setEmployee(data);

                // -----------------------------------------
                // SET FORM DATA
                // -----------------------------------------

                setFormData({

                    firstName:
                        data.firstName || "",

                    lastName:
                        data.lastName || "",

                    email:
                        data.email || "",

                    phone:
                        data.phone || "",

                    salary:
                        data.salary ?? "",

                    designation:
                        data.designation || "",

                    joiningDate:
                        data.joiningDate
                            ? String(
                                data.joiningDate
                            ).substring(0, 10)
                            : "",

                    departmentId:
                        data.department?.id ??
                        data.departmentId ??
                        ""

                });

            } catch (err) {

                console.error(
                    "Load employee error:",
                    err
                );

                if (!cancelled) {

                    setError(
                        err.message ||
                        "Unable to load employee."
                    );

                }

            } finally {

                if (!cancelled) {

                    setLoading(false);

                }

            }

        };

        loadEmployee();

        // ---------------------------------------------
        // CLEANUP
        // ---------------------------------------------

        return () => {

            cancelled = true;

        };

    }, [id]);

    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setFormData((previous) => ({

            ...previous,

            [name]: value

        }));

    };

    // =====================================================
    // HANDLE PHOTO SELECT
    // =====================================================

    const handlePhotoChange = (event) => {

        const file = event.target.files?.[0];

        if (!file) {

            setSelectedPhoto(null);

            setPhotoPreview("");

            return;

        }

        // -----------------------------------------
        // CHECK FILE TYPE
        // -----------------------------------------

        if (!file.type.startsWith("image/")) {

            setError(
                "Please select a valid image file."
            );

            event.target.value = "";

            setSelectedPhoto(null);

            setPhotoPreview("");

            return;

        }

        // -----------------------------------------
        // CHECK FILE SIZE
        // -----------------------------------------

        const maxSize =
            5 * 1024 * 1024;

        if (file.size > maxSize) {

            setError(
                "Photo size must be less than 5 MB."
            );

            event.target.value = "";

            setSelectedPhoto(null);

            setPhotoPreview("");

            return;

        }

        // -----------------------------------------
        // CLEAR ERROR
        // -----------------------------------------

        setError("");

        // -----------------------------------------
        // SAVE FILE
        // -----------------------------------------

        setSelectedPhoto(file);

        // -----------------------------------------
        // CREATE PREVIEW
        // -----------------------------------------

        const previewUrl =
            URL.createObjectURL(file);

        setPhotoPreview(previewUrl);

    };

    // =====================================================
    // UPDATE EMPLOYEE
    // =====================================================

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");

        setSuccess("");

        // =================================================
        // VALIDATION
        // =================================================

        if (!formData.firstName.trim()) {

            setError(
                "First name is required."
            );

            return;

        }

        if (!formData.lastName.trim()) {

            setError(
                "Last name is required."
            );

            return;

        }

        if (!formData.email.trim()) {

            setError(
                "Email is required."
            );

            return;

        }

        if (!formData.salary) {

            setError(
                "Salary is required."
            );

            return;

        }

        if (!formData.designation.trim()) {

            setError(
                "Designation is required."
            );

            return;

        }

        if (!formData.joiningDate) {

            setError(
                "Joining date is required."
            );

            return;

        }

        if (!formData.departmentId) {

            setError(
                "Department ID is required."
            );

            return;

        }

        try {

            setSaving(true);

            // =================================================
            // EMPLOYEE OBJECT
            // =================================================

            const updatedEmployee = {

                firstName:
                    formData.firstName.trim(),

                lastName:
                    formData.lastName.trim(),

                email:
                    formData.email.trim(),

                phone:
                    formData.phone.trim(),

                salary:
                    Number(formData.salary),

                designation:
                    formData.designation.trim(),

                joiningDate:
                    formData.joiningDate,

                departmentId:
                    Number(formData.departmentId)

            };

            console.log(
                "Updating employee:",
                updatedEmployee
            );

            // =================================================
            // UPDATE EMPLOYEE INFORMATION
            // =================================================

            const response =
                await updateEmployee(
                    id,
                    updatedEmployee
                );

            console.log(
                "Update employee response:",
                response
            );

            // =================================================
            // UPLOAD PHOTO IF SELECTED
            // =================================================

            if (selectedPhoto) {

                console.log(
                    "Uploading employee photo..."
                );

                await uploadEmployeePhoto(
                    id,
                    selectedPhoto
                );

                console.log(
                    "Employee photo uploaded successfully."
                );

            }

            // =================================================
            // SUCCESS MESSAGE
            // =================================================

            setSuccess(
                selectedPhoto
                    ? "Employee information and photo updated successfully."
                    : "Employee information updated successfully."
            );

            // =================================================
            // REDIRECT
            // =================================================

            setTimeout(() => {

                navigate("/employees");

            }, 1200);

        } catch (err) {

            console.error(
                "Update employee error:",
                err
            );

            setError(
                err.message ||
                "Unable to update employee."
            );

        } finally {

            setSaving(false);

        }

    };

    // =====================================================
    // LOADING SCREEN
    // =====================================================

    if (loading) {

        return (
            <div className="text-muted" style={{ padding: "60px", textAlign: "center" }}>
                Loading employee...
            </div>
        );

    }

    // =====================================================
    // UI
    // =====================================================

    return (

        <div style={{ maxWidth: "760px" }}>

            <div className="page-header">
                <div>
                    <h1>Edit Employee</h1>
                    <p>Update employee information.</p>
                </div>
            </div>

            <div className="card card-pad">

                {/* ERROR */}

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                {/* SUCCESS */}

                {success && (
                    <div className="alert alert-success">
                        {success}
                    </div>
                )}

                {/* EMPLOYEE ID */}

                {employee && (
                    <div className="panel-subtle" style={{ padding: "12px 16px", marginBottom: "20px" }}>
                        <strong>Employee ID:</strong> {employee.id}
                    </div>
                )}

                {/* =================================================
                    PHOTO SECTION
                ================================================= */}

                <div className="panel-subtle">

                    <h3 style={{ marginBottom: "15px" }}>Employee Photo</h3>

                    <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>

                        {/* PHOTO PREVIEW */}

                        <div
                            style={{
                                width: "110px",
                                height: "110px",
                                borderRadius: "50%",
                                overflow: "hidden",
                                border: "3px solid #fff",
                                boxShadow: "var(--shadow-sm)",
                                background: "var(--gray-200)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                color: "var(--gray-500)",
                                fontSize: "13px",
                                textAlign: "center",
                            }}
                        >

                            {photoPreview ? (
                                <img
                                    src={photoPreview}
                                    alt="Selected employee"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            ) : employee?.photoUrl ? (
                                <img
                                    src={
                                        employee.photoUrl.startsWith("http")
                                            ? employee.photoUrl
                                            : `${API_ROOT_URL}${employee.photoUrl}`
                                    }
                                    alt="Employee"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            ) : employee?.photoPath ? (
                                <img
                                    src={
                                        employee.photoPath.startsWith("http")
                                            ? employee.photoPath
                                            : `${API_ROOT_URL}${employee.photoPath}`
                                    }
                                    alt="Employee"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            ) : (
                                <span>No Photo</span>
                            )}

                        </div>

                        {/* FILE INPUT */}

                        <div style={{ flex: 1, minWidth: "250px" }}>

                            <label className="field-label" style={{ display: "block", marginBottom: "8px" }}>
                                Choose New Photo
                            </label>

                            <div className="file-input-wrap">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                />
                            </div>

                            <p className="field-hint" style={{ marginTop: "8px" }}>
                                JPG, JPEG, PNG or other image files. Maximum size: 5 MB.
                            </p>

                            {selectedPhoto && (
                                <p style={{ fontSize: "13px", color: "var(--success-text)", marginTop: "8px" }}>
                                    Selected: {selectedPhoto.name}
                                </p>
                            )}

                        </div>

                    </div>

                </div>

                {/* =================================================
                    FORM
                ================================================= */}

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        {/* FIRST NAME */}

                        <div className="field-group">
                            <label className="field-label">First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                className="field-input"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="Enter first name"
                            />
                        </div>

                        {/* LAST NAME */}

                        <div className="field-group">
                            <label className="field-label">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                className="field-input"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Enter last name"
                            />
                        </div>

                        {/* EMAIL */}

                        <div className="field-group">
                            <label className="field-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="field-input"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                            />
                        </div>

                        {/* PHONE */}

                        <div className="field-group">
                            <label className="field-label">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                className="field-input"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                maxLength="10"
                            />
                        </div>

                        {/* SALARY */}

                        <div className="field-group">
                            <label className="field-label">Salary</label>
                            <input
                                type="number"
                                name="salary"
                                className="field-input"
                                value={formData.salary}
                                onChange={handleChange}
                                placeholder="Enter salary"
                                min="0"
                            />
                        </div>

                        {/* DESIGNATION */}

                        <div className="field-group">
                            <label className="field-label">Designation</label>
                            <input
                                type="text"
                                name="designation"
                                className="field-input"
                                value={formData.designation}
                                onChange={handleChange}
                                placeholder="Enter designation"
                            />
                        </div>

                        {/* JOINING DATE */}

                        <div className="field-group">
                            <label className="field-label">Joining Date</label>
                            <input
                                type="date"
                                name="joiningDate"
                                className="field-input"
                                value={formData.joiningDate}
                                onChange={handleChange}
                            />
                        </div>

                        {/* DEPARTMENT ID */}

                        <div className="field-group">
                            <label className="field-label">Department ID</label>
                            <input
                                type="number"
                                name="departmentId"
                                className="field-input"
                                value={formData.departmentId}
                                onChange={handleChange}
                                placeholder="Enter department ID"
                                min="1"
                            />
                        </div>

                    </div>

                    {/* =================================================
                        BUTTONS
                    ================================================= */}

                    <div className="form-actions">

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                        >
                            {saving
                                ? "Updating Employee..."
                                : "Update Employee"
                            }
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => navigate("/employees")}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default EditEmployee;
