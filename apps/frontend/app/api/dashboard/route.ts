import { serverApiFetcher } from "@/lib/api/fetcher";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { res } = await serverApiFetcher("/portfolio/assets", {
    method: "POST",
    body: JSON.stringify({
      symbol: body.symbol.toUpperCase(),
      quantity: body.quantity,
      priceOnPurchase: body.price / body.quantity, // Return current price of the asset
    }),
  });

  if (!res.ok) {
    console.error(await res.json());
    return NextResponse.json(
      { error: "Failed to add asset to portfolio" },
      { status: res.status },
    );
  }

  return NextResponse.json(await res.json());
}

export async function PUT(request: Request) {
  const body = await request.json();

  const { res } = await serverApiFetcher("/portfolio/assets", {
    method: "PUT",
    body: JSON.stringify({
      symbol: body.symbol.toUpperCase(),
      quantity: body.quantity,
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to edit asset in portfolio" },
      { status: res.status },
    );
  }

  return NextResponse.json(await res.json());
}

export async function DELETE(request: Request) {
  const body = await request.json();

  const { res } = await serverApiFetcher("/portfolio/assets", {
    method: "DELETE",
    body: JSON.stringify({
      symbol: body.symbol.toUpperCase(),
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to delete asset from portfolio" },
      { status: res.status },
    );
  }

  return NextResponse.json(await res.json());
}
