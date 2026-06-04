 export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000") + "/api";

const getAuthToken = () => {
    if (typeof window !== "undefined") {
        const match = document.cookie.match(new RegExp('(^| )admin-auth=([^;]+)'));
        if (match) return match[2];
    }
    return null;
};

const getHeaders = (isFormData: boolean = false) => {
    const headers: Record<string, string> = {};
    if (!isFormData) {
        headers["Content-Type"] = "application/json";
    }
    const token = getAuthToken();
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
};

export const api = {
    async get(endpoint: string) {
        const url = `${API_URL}${endpoint}`;
        console.log(`🌐 API Request [GET]: ${url}`);
        const response = await fetch(url, {
            headers: getHeaders(),
        });
        return this.handleResponse(response);
    },

    async post(endpoint: string, data: any) {
        const isFormData = data instanceof FormData;
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "POST",
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        return this.handleResponse(response);
    },

    async put(endpoint: string, data: any) {
        const isFormData = data instanceof FormData;
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "PUT",
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        return this.handleResponse(response);
    },

    async delete(endpoint: string) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "DELETE",
            headers: getHeaders(),
        });
        return this.handleResponse(response);
    },

    async handleResponse(response: Response) {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(result.error || result.message || "Request failed");
        }
        return result;
    }
};
