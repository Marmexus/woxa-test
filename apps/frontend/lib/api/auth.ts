'use server';

import apiFetcher from "./fetcher";

export default async function login(previousState: any, formData: FormData) {
    const username = formData.get('username');
    const password = formData.get('password');

    const response = await apiFetcher('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });

    if (!response.ok) {
        throw new Error('Failed to login');
    }
}