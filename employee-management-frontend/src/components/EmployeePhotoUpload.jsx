import { useState } from "react";
import { uploadEmployeePhoto } from "../services/api";

function EmployeePhotoUpload({ employeeId, onUploadSuccess }) {

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // =====================================================
    // HANDLE FILE SELECTION
    // =====================================================

    const handleFileChange = (event) => {

        const selectedFile = event.target.files[0];

        setError("");
        setSuccess("");

        if (!selectedFile) {
            setFile(null);
            setPreview("");
            return;
        }


        // -------------------------------------------------
        // CHECK FILE TYPE
        // -------------------------------------------------

        if (!selectedFile.type.startsWith("image/")) {

            setError(
                "Please select a valid image file."
            );

            setFile(null);
            setPreview("");

            return;
        }


        // -------------------------------------------------
        // CHECK FILE SIZE
        // -------------------------------------------------

        if (selectedFile.size > 5 * 1024 * 1024) {

            setError(
                "Image size must be less than 5 MB."
            );

            setFile(null);
            setPreview("");

            return;
        }


        setFile(selectedFile);


        // -------------------------------------------------
        // CREATE PREVIEW
        // -------------------------------------------------

        const imageUrl =
            URL.createObjectURL(selectedFile);

        setPreview(imageUrl);
    };


    // =====================================================
    // UPLOAD PHOTO
    // =====================================================

    const handleUpload = async () => {

        setError("");
        setSuccess("");


        // -------------------------------------------------
        // CHECK EMPLOYEE ID
        // -------------------------------------------------

        if (!employeeId) {

            setError(
                "Employee ID is required."
            );

            return;
        }


        // -------------------------------------------------
        // CHECK FILE
        // -------------------------------------------------

        if (!file) {

            setError(
                "Please select an image first."
            );

            return;
        }


        try {

            setLoading(true);


            console.log(
                "Uploading employee photo:",
                employeeId,
                file
            );


            // -------------------------------------------------
            // API CALL
            // -------------------------------------------------

            const response =
                await uploadEmployeePhoto(
                    employeeId,
                    file
                );


            console.log(
                "Photo upload response:",
                response
            );


            setSuccess(
                "Employee photo uploaded successfully."
            );


            // -------------------------------------------------
            // NOTIFY PARENT COMPONENT
            // -------------------------------------------------

            if (onUploadSuccess) {

                onUploadSuccess(response);

            }


            // -------------------------------------------------
            // CLEAR FILE
            // -------------------------------------------------

            setFile(null);
            setPreview("");


        } catch (error) {

            console.error(
                "Photo upload error:",
                error
            );


            setError(
                error.message ||
                "Unable to upload employee photo."
            );

        } finally {

            setLoading(false);
        }
    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div
            style={{
                marginTop: "20px",
                padding: "20px",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                backgroundColor: "#f9fafb"
            }}
        >

            {/* =================================================
                TITLE
            ================================================= */}

            <h3
                style={{
                    marginTop: 0,
                    marginBottom: "15px"
                }}
            >
                Upload Employee Photo
            </h3>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div
                    style={{
                        backgroundColor: "#fee2e2",
                        color: "#b91c1c",
                        padding: "10px",
                        borderRadius: "6px",
                        marginBottom: "15px"
                    }}
                >
                    {error}
                </div>

            )}


            {/* =================================================
                SUCCESS
            ================================================= */}

            {success && (

                <div
                    style={{
                        backgroundColor: "#dcfce7",
                        color: "#166534",
                        padding: "10px",
                        borderRadius: "6px",
                        marginBottom: "15px"
                    }}
                >
                    {success}
                </div>

            )}


            {/* =================================================
                FILE INPUT
            ================================================= */}

            <div
                style={{
                    marginBottom: "15px"
                }}
            >

                <label
                    style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600"
                    }}
                >
                    Select Photo
                </label>


                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={loading}
                />

            </div>


            {/* =================================================
                IMAGE PREVIEW
            ================================================= */}

            {preview && (

                <div
                    style={{
                        marginBottom: "15px",
                        textAlign: "center"
                    }}
                >

                    <p
                        style={{
                            fontWeight: "600"
                        }}
                    >
                        Preview
                    </p>


                    <img
                        src={preview}
                        alt="Preview"
                        style={{
                            width: "150px",
                            height: "150px",
                            objectFit: "cover",
                            borderRadius: "50%",
                            border: "3px solid #e5e7eb"
                        }}
                    />

                </div>

            )}


            {/* =================================================
                SELECTED FILE NAME
            ================================================= */}

            {file && (

                <p
                    style={{
                        color: "#4b5563",
                        fontSize: "14px"
                    }}
                >
                    Selected file: {file.name}
                </p>

            )}


            {/* =================================================
                UPLOAD BUTTON
            ================================================= */}

            <button
                type="button"
                onClick={handleUpload}
                disabled={loading || !file}
                style={{
                    padding: "11px 18px",
                    border: "none",
                    borderRadius: "6px",
                    backgroundColor:
                        loading || !file
                            ? "#9ca3af"
                            : "#2563eb",
                    color: "white",
                    cursor:
                        loading || !file
                            ? "not-allowed"
                            : "pointer",
                    fontWeight: "600"
                }}
            >

                {loading
                    ? "Uploading..."
                    : "Upload Photo"
                }

            </button>

        </div>
    );
}

export default EmployeePhotoUpload;