"use server";

import { Asset, DashboardData } from "@/types/dashboard";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { serverApiFetcher } from "./fetcher";

export default async function getDashboardData(): Promise<DashboardData> {
  const cookieStore = await cookies();

  const { res } = await serverApiFetcher("/portfolio", {
    method: "GET",
  });

  if (!res.ok) {
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    redirect("/login");
  }

  const data = await res.json();
  return data;
}

export async function fetchAssets(): Promise<Asset[]> {
  const { res } = await serverApiFetcher("/portfolio/assets", {
    method: "GET",
  });

  if (!res.ok) {
    console.error(await res.json());
    return [];
  }

  return await res.json();
}
