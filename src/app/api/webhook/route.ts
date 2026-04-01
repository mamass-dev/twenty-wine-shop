import { NextResponse } from "next/server";

export async function POST() {
  // Stripe webhook will be implemented when env vars are configured
  return NextResponse.json({ received: true });
}
