import { supabase } from "./supabase";

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
    throw new Error("Missing backend API URL.");
}

async function apiRequest(path, method = "GET", body) {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
        throw error;
    }

    const token = data.session?.access_token;

    if (!token) {
        throw new Error("Authentication required.");
    }

    const headers = {
        Authorization: `Bearer ${token}`
    };

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers,
        body: body !== undefined
            ? JSON.stringify(body)
            : undefined
    });

    if (response.status === 204) {
        return null;
    }

    const contentType = response.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
        throw new Error("Backend returned an unexpected response.");
    }

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "API request failed.");
    }

    return result;
}

export function apiGet(path) {
    return apiRequest(path, "GET");
}

export function apiPost(path, body) {
    return apiRequest(path, "POST", body);
}

export function apiPatch(path, body) {
    return apiRequest(path, "PATCH", body);
}

export function apiDelete(path) {
    return apiRequest(path, "DELETE");
}