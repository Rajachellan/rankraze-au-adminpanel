import { getApiBaseUrl, getApiUrl } from "./apiBaseUrl";

export { getApiBaseUrl, getApiUrl };
/** @deprecated Use getApiUrl() so production host detection works at request time */
export const API_URL = getApiUrl();
export const API_BASE_URL = getApiBaseUrl();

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
        const url = `${getApiUrl()}${endpoint}`;
        console.log(`🌐 API Request [GET]: ${url}`);
        const response = await fetch(url, {
            headers: getHeaders(),
        });
        return this.handleResponse(response);
    },

    async post(endpoint: string, data: any) {
        const isFormData = data instanceof FormData;
        const response = await fetch(`${getApiUrl()}${endpoint}`, {
            method: "POST",
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        return this.handleResponse(response);
    },

    async put(endpoint: string, data: any) {
        const isFormData = data instanceof FormData;
        const response = await fetch(`${getApiUrl()}${endpoint}`, {
            method: "PUT",
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        return this.handleResponse(response);
    },

    async delete(endpoint: string) {
        const response = await fetch(`${getApiUrl()}${endpoint}`, {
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
