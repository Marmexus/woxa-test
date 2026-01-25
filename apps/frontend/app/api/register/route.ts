import apiFetcher from "@/lib/api/fetcher";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = await request.json();

    const res = await apiFetcher("/auth/register", {
        method: "POST",
        body: JSON.stringify(body),
    });

    const response = NextResponse.json(
        await res.json(),
        { status: res.status }
    );

    return response;
}