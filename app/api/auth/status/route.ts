import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get("talipu_session");

    // Check that the session cookie has the expected value
    const isAuthenticated = Boolean(
      session && session.value === "talipu_session_token_verified",
    );

    return NextResponse.json({ isAuthenticated }, { status: 200 });
  } catch (err) {
    console.error("Auth status error:", err);

    return NextResponse.json({ isAuthenticated: false }, { status: 200 });
  }
}
