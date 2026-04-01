import { NextResponse } from "next/server";

export async function POST() {
  // Stripe checkout will be implemented when env vars are configured
  return NextResponse.json({ url: null }, { status: 501 });
}
