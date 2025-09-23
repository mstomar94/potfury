import { getDatabase } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const db = await getDatabase();
    const potholes = db.collection("potholes");

    const result = await potholes.findOneAndUpdate(
      { id },
      { $inc: { reportCount: 1 }, $set: { updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );

    if (!result) {
      return NextResponse.json({ error: "Pothole not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, pothole: result });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
