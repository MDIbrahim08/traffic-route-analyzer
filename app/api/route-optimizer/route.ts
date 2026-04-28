import { NextRequest, NextResponse } from "next/server";
import { generateRoutes } from "@/lib/mockRoutes";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { source, destination, departureTime, preference } = body;

    if (!source || !destination) {
      return NextResponse.json(
        { error: "Source and destination are required." },
        { status: 400 }
      );
    }

    // Simulate slight processing delay (ML inference simulation)
    await new Promise((r) => setTimeout(r, 900));

    const routes = generateRoutes({ source, destination, departureTime, preference });

    return NextResponse.json({
      success: true,
      source,
      destination,
      preference,
      departureTime,
      generatedAt: new Date().toISOString(),
      routes,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
