import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    addEmployee,
    getDepartments,
    uploadEmployeePhoto
} from "../services/api";

function AddEmployee() {

    const navigate = useNavigate();

    // =====================================================
    // FORM DATA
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
    // DEPARTMENTS
    // =====================================================

    const [departments, setDepartments] = useState([]);
    const [departmentsLoading, setDepartmentsLoading] = useState(true);

    // =====================================================
    // PAGE STATE
    // =====================================================

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    // =====================================================
    // PHOTO STATE
    // =====================================================

    const [photoFile, setPhotoFile] = useState(null);
    const [photoPreview, setPhotoPreview] = useState("");
    const [photoError, setPhotoError] = useState("");

    // =====================================================
    // FETCH DEPARTMENTS
    // =====================================================

    useEffect(() => {

        const loadDepartments = async () => {

            try {

                setDepartmentsLoading(true);
                setError("");

                const response = await getDepartments();

                console.log(
                    "Departments API Response:",
                    response
                );

                setDepartments(response.data || []);

            } catch (error) {

                console.error(
                    "Department loading error:",
                    error
                );

                setError(
                    error.message ||
                    "Unable to load departments."
                );

            } finally {

                setDepartmentsLoading(false);

            }
        };

        loadDepartments();

    }, []);

    // =====================================================
    // CLEAN PHOTO PREVIEW URL
    // =====================================================

    useEffect(() => {

        return () => {

            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }

        };

    }, [photoPreview]);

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
    // HANDLE PHOTO SELECTION
    // =====================================================

    const handlePhotoChange = (event) => {

        const selectedFile =
            event.target.files[0];

        setPhotoError("");

        if (!selectedFile) {

            setPhotoFile(null);
            setPhotoPreview("");

            return;
        }

        // =================================================
        // CHECK IMAGE TYPE
        // =================================================

        if (!selectedFile.type.startsWith("image/")) {

            setPhotoFile(null);
            setPhotoPreview("");

            setPhotoError(
                "Please select a valid image file."
            );

            return;
        }

        // =================================================
        // CHECK IMAGE SIZE
        // =================================================

        if (selectedFile.size > 5 * 1024 * 1024) {

            setPhotoFile(null);
            setPhotoPreview("");

            setPhotoError(
                "Image size must be less than 5 MB."
            );

            return;
        }

        // =================================================
        // SAVE FILE
        // =================================================

        setPhotoFile(selectedFile);

        // =================================================
        // CREATE PREVIEW
        // =================================================

        const previewUrl =
            URL.createObjectURL(selectedFile);

        setPhotoPreview(previewUrl);

    };

    // =====================================================
    // CREATE EMPLOYEE + UPLOAD PHOTO
    // =====================================================

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");
        setSuccess("");
        setPhotoError("");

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

        if (!formData.phone.trim()) {

            setError(
                "Phone number is required."
            );

            return;
        }

        if (formData.phone.trim().length !== 10) {

            setError(
                "Phone number must contain exactly 10 digits."
            );

            return;
        }

        if (!formData.salary) {

            setError(
                "Salary is required."
            );

            return;
        }

        if (Number(formData.salary) < 0) {

            setError(
                "Salary cannot be negative."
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
                "Please select a department."
            );

            return;
        }

        // =================================================
        // PHOTO VALIDATION
        // =================================================

        if (!photoFile) {

            setPhotoError(
                "Please select an employee photo."
            );

            return;
        }

        // =================================================
        // START LOADING
        // =================================================

        try {

            setLoading(true);

            // =================================================
            // API 1
            // CREATE EMPLOYEE
            // =================================================

            const employee = {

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
                "Creating employee:",
                employee
            );

            const response =
                await addEmployee(employee);

            console.log(
                "Add employee response:",
                response
            );

            // =================================================
            // GET CREATED EMPLOYEE ID
            // =================================================

            const employeeId =
                response?.data?.id ||
                response?.data?.employeeId ||
                response?.id ||
                response?.employeeId;

            console.log(
                "Created Employee ID:",
                employeeId
            );

            if (!employeeId) {

                throw new Error(
                    "Employee was created, but employee ID was not returned by the server."
                );
            }

            // =================================================
            // API 2
            // UPLOAD EMPLOYEE PHOTO
            // =================================================

            console.log(
                "Uploading photo for employee:",
                employeeId
            );

            await uploadEmployeePhoto(
                employeeId,
                photoFile
            );

            console.log(
                "Employee photo uploaded successfully."
            );

            // =================================================
            // SUCCESS
            // =================================================

            setSuccess(
                "Employee and photo added successfully!"
            );

            // =================================================
            // REDIRECT TO EMPLOYEE LIST
            // =================================================

            setTimeout(() => {

                navigate("/employees");

            }, 1000);

        } catch (error) {

            console.error(
                "Add employee error:",
                error
            );

            setError(
                error.message ||
                "Unable to add employee."
            );

        } finally {

            setLoading(false);

        }

    };

    // =====================================================
    // UI
    // =====================================================

    return (

        <div style={{ maxWidth: "760px" }}>

            <div className="page-header">
                <div>
                    <h1>Add Employee</h1>
                    <p>Add a new employee and their profile photo.</p>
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

                {/* EMPLOYEE FORM */}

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
                                disabled={loading}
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
                                disabled={loading}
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
                                disabled={loading}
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
                                placeholder="Enter 10 digit phone number"
                                maxLength="10"
                                disabled={loading}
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
                                disabled={loading}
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
                                disabled={loading}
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
                                disabled={loading}
                            />
                        </div>

                        {/* DEPARTMENT */}

                        <div className="field-group">
                            <label className="field-label">Department</label>
                            <select
                                name="departmentId"
                                className="field-select"
                                value={formData.departmentId}
                                onChange={handleChange}
                                disabled={departmentsLoading || loading}
                            >

                                <option value="">
                                    {departmentsLoading
                                        ? "Loading departments..."
                                        : "Select Department"
                                    }
                                </option>

                                {departments.map((department) => (
                                    <option key={department.id} value={department.id}>
                                        {department.departmentName} - {department.location}
                                    </option>
                                ))}

                            </select>
                        </div>

                    </div>

                    {/* =================================================
                        EMPLOYEE PHOTO
                    ================================================= */}

                    <div className="panel-subtle" style={{ marginTop: "22px" }}>

                        <h3 style={{ marginBottom: "6px" }}>Employee Photo</h3>
                        <p className="text-muted" style={{ marginBottom: "15px", fontSize: "13.5px" }}>
                            Select a profile photo for the employee.
                        </p>

                        {/* PHOTO ERROR */}

                        {photoError && (
                            <div className="alert alert-error">
                                {photoError}
                            </div>
                        )}

                        {/* FILE INPUT */}

                        <div className="field-group">
                            <label className="field-label">Select Employee Photo</label>

                            <div className="file-input-wrap">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                    disabled={loading}
                                />
                            </div>

                            <p className="field-hint">
                                JPG, JPEG, PNG or other image formats. Maximum size: 5 MB.
                            </p>
                        </div>

                        {/* =================================================
                            PHOTO PREVIEW
                        ================================================= */}

                        {photoPreview && (
                            <div style={{ textAlign: "center", marginTop: "18px" }}>
                                <p style={{ fontWeight: "600", marginBottom: "10px" }}>Photo Preview</p>
                                <img
                                    src={photoPreview}
                                    alt="Employee Preview"
                                    className="detail-photo"
                                />
                            </div>
                        )}

                        {/* =================================================
                            SELECTED FILE
                        ================================================= */}

                        {photoFile && (
                            <div
                                className="card"
                                style={{
                                    padding: "12px 14px",
                                    marginTop: "15px",
                                    fontSize: "13.5px",
                                    background: "#fff"
                                }}
                            >
                                <strong>Selected file:</strong>
                                <br />
                                {photoFile.name}
                                <br />
                                Size: {(photoFile.size / (1024 * 1024)).toFixed(2)} MB
                            </div>
                        )}

                    </div>

                    {/* =================================================
                        BUTTONS
                    ================================================= */}

                    <div className="form-actions">

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ flex: 1 }}
                            disabled={
                                loading ||
                                departmentsLoading ||
                                departments.length === 0
                            }
                        >
                            {loading
                                ? "Creating Employee & Uploading Photo..."
                                : "Create Employee"
                            }
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => navigate("/employees")}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
}

export default AddEmployee;
