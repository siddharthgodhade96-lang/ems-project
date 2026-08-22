// =====================================================
// API BASE URL
// =====================================================

export const API_ROOT_URL = import.meta.env.VITE_API_URL || "http://localhost:9090";
const API_BASE_URL = `${API_ROOT_URL}/api`;

// =====================================================
// GET JWT TOKEN
// =====================================================

const getToken = () => {

    return (
        localStorage.getItem("token") ||
        localStorage.getItem("jwt") ||
        localStorage.getItem("accessToken")
    );

};

// =====================================================
// LOGOUT / CLEAR AUTHENTICATION
// =====================================================

const clearAuthentication = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("jwt");

    localStorage.removeItem("accessToken");

    localStorage.removeItem("username");

    localStorage.removeItem("role");

};

// =====================================================
// COMMON RESPONSE HANDLER
// =====================================================

const handleResponse = async (response) => {

    const text = await response.text();

    let data = {};

    if (text) {

        try {

            data = JSON.parse(text);

        } catch {

            data = {
                message: text
            };

        }

    }

    // =================================================
    // SUCCESS
    // =================================================

    if (response.ok) {

        return data;

    }

    // =================================================
    // 401
    // =================================================

    if (response.status === 401) {

        clearAuthentication();

        throw new Error(
            data.message ||
            data.error ||
            "Your session has expired. Please login again."
        );

    }

    // =================================================
    // 403
    // =================================================

    if (response.status === 403) {

        throw new Error(
            data.message ||
            data.error ||
            "Access denied. You do not have permission to perform this action."
        );

    }

    // =================================================
    // 404
    // =================================================

    if (response.status === 404) {

        throw new Error(
            data.message ||
            data.error ||
            "Requested resource was not found."
        );

    }

    // =================================================
    // 400
    // =================================================

    if (response.status === 400) {

        throw new Error(
            data.message ||
            data.error ||
            "Invalid request. Please check the entered information."
        );

    }

    // =================================================
    // 500
    // =================================================

    if (response.status >= 500) {

        throw new Error(
            data.message ||
            data.error ||
            "Server error. Please try again later."
        );

    }

    // =================================================
    // OTHER ERRORS
    // =================================================

    throw new Error(
        data.message ||
        data.error ||
        `Request failed with status ${response.status}`
    );

};

// =====================================================
// CREATE AUTH HEADERS
// =====================================================

const getAuthHeaders = () => {

    const token = getToken();

    return {

        "Content-Type": "application/json",

        ...(token
            ? {
                Authorization:
                    `Bearer ${token}`
            }
            : {}
        )

    };

};

// =====================================================
// LOGIN
// =====================================================

export const loginUser = async (
    username,
    password
) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/auth/login`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    username,
                    password
                })
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// GET ALL EMPLOYEES
// =====================================================

export const getEmployees = async () => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees`,
            {
                method: "GET",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// GET EMPLOYEE BY ID
// =====================================================

export const getEmployeeById = async (id) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees/${id}`,
            {
                method: "GET",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// ADD EMPLOYEE
// =====================================================

export const addEmployee = async (
    employee
) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees`,
            {
                method: "POST",

                headers:
                    getAuthHeaders(),

                body:
                    JSON.stringify(employee)
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// UPDATE EMPLOYEE
// =====================================================

export const updateEmployee = async (
    id,
    employee
) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees/${id}`,
            {
                method: "PUT",

                headers:
                    getAuthHeaders(),

                body:
                    JSON.stringify(employee)
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// DELETE EMPLOYEE
// =====================================================

export const deleteEmployee = async (id) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees/${id}`,
            {
                method: "DELETE",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// UPLOAD EMPLOYEE PHOTO
// =====================================================

export const uploadEmployeePhoto = async (
    id,
    file
) => {

    const token = getToken();

    // -------------------------------------------------
    // CREATE FORM DATA
    // -------------------------------------------------

    const formData = new FormData();

    formData.append(
        "file",
        file
    );

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees/${id}/upload-photo`,
            {
                method: "POST",

                headers: {

                    ...(token
                        ? {
                            Authorization:
                                `Bearer ${token}`
                        }
                        : {}
                    )

                },

                // IMPORTANT:
                // Do NOT add Content-Type here.
                // Browser automatically sets:
                // multipart/form-data + boundary

                body:
                    formData
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// SEARCH EMPLOYEES
// =====================================================

export const searchEmployees = async (
    keyword = "",
    page = 0,
    size = 10,
    sortBy = "id",
    sortDir = "asc"
) => {

    const token = getToken();

    const params =
        new URLSearchParams();

    params.append(
        "keyword",
        keyword
    );

    params.append(
        "page",
        page
    );

    params.append(
        "size",
        size
    );

    params.append(
        "sortBy",
        sortBy
    );

    params.append(
        "sortDir",
        sortDir
    );

    try {

        const response = await fetch(
            `${API_BASE_URL}/employees/search?${params.toString()}`,
            {
                method: "GET",

                headers: token
                    ? {
                        Authorization:
                            `Bearer ${token}`
                    }
                    : {}
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// GET DASHBOARD
// =====================================================

export const getDashboard = async () => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/dashboard`,
            {
                method: "GET",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// GET ALL DEPARTMENTS
// =====================================================

export const getDepartments = async () => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/departments`,
            {
                method: "GET",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// GET DEPARTMENT BY ID
// =====================================================

export const getDepartmentById = async (id) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/departments/${id}`,
            {
                method: "GET",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// ADD DEPARTMENT
// =====================================================

export const addDepartment = async (
    department
) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/departments`,
            {
                method: "POST",

                headers:
                    getAuthHeaders(),

                body:
                    JSON.stringify(department)
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// UPDATE DEPARTMENT
// =====================================================

export const updateDepartment = async (
    id,
    department
) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/departments/${id}`,
            {
                method: "PUT",

                headers:
                    getAuthHeaders(),

                body:
                    JSON.stringify(department)
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};

// =====================================================
// DELETE DEPARTMENT
// =====================================================

export const deleteDepartment = async (id) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/departments/${id}`,
            {
                method: "DELETE",

                headers:
                    getAuthHeaders()
            }
        );

        return await handleResponse(
            response
        );

    } catch (error) {

        if (error instanceof TypeError) {

            throw new Error(
                "Unable to connect to the server.",
                {
                    cause: error
                }
            );

        }

        throw error;

    }

};