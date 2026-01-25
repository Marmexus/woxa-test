import authFetcher from "@/lib/api/fetcher";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = await request.json();

    const res = await authFetcher("/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
    });
    console.log(res);

    const response = NextResponse.json(
        await res.json(),
        { status: res.status }
    );

    const setCookie = res.headers.get('set-cookie');
    if (setCookie) {
        response.headers.set('set-cookie', setCookie);
    }

    return response;
}