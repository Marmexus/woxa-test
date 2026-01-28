import { cookies } from "next/headers";
import { API_URL } from "../constants";

export default async function apiFetcher(url: string, options: RequestInit) {
  return fetch(`${API_URL}${url}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

export async function serverApiFetcher(url: string, options: RequestInit) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  // Request
  let res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
      ...options.headers,
    },
  });

  if (res.status !== 401) {
    return { res };
  }

  // Refresh
  const refreshRes = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
  });

  if (!refreshRes.ok) {
    return { res: refreshRes, refreshed: false };
  }

  // Get ALL Set-Cookie headers
  const setCookieHeaders = refreshRes.headers.getSetCookie();
  if (!setCookieHeaders || setCookieHeaders.length === 0) {
    return { res: refreshRes, refreshed: false };
  }

  // Auto-forward new cookies to the client
  for (const setCookie of setCookieHeaders) {
    const [nameValue] = setCookie.split(";");
    const [name, ...valueParts] = nameValue.split("=");
    const value = valueParts.join("="); // Handle values with '=' in them

    cookieStore.set(name.trim(), value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  }

  // Parse cookies for retry request
  const parsedCookies = setCookieHeaders
    .map((cookie) => cookie.split(";")[0].trim())
    .join("; ");

  // Retry original request
  res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Cookie: parsedCookies,
      ...options.headers,
    },
  });

  return { res, refreshed: true };
}
