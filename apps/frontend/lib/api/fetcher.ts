import { API_URL } from "../constants";

export default async function apiFetcher(url: string, options: RequestInit) {
    return fetch(`${API_URL}${url}`, {
        ...options,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });
}