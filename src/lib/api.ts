const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://api.rankraze.com") + "/api";

export const api = {
    async get(endpoint: string) {
        const url = `${API_URL}${endpoint}`;
        console.log(`🌐 API Request [GET]: ${url}`);
        const response = await fetch(url);
        return this.handleResponse(response);
    },

    async post(endpoint: string, data: any) {
        const isFormData = data instanceof FormData;
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "POST",
            headers: isFormData ? {} : { "Content-Type": "application/json" },
            body: isFormData ? data : JSON.stringify(data),
        });
        return this.handleResponse(response);
    },

    async put(endpoint: string, data: any) {
        const isFormData = data instanceof FormData;
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "PUT",
            headers: isFormData ? {} : { "Content-Type": "application/json" },
            body: isFormData ? data : JSON.stringify(data),
        });
        return this.handleResponse(response);
    },

    async delete(endpoint: string) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "DELETE",
        });
        return this.handleResponse(response);
    },

    async handleResponse(response: Response) {
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error || result.message || "Request failed");
        }
        return result;
    }
};
