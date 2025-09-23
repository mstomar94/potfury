import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function POST(request: Request, contextPromise: Promise<{ params: { id: string } }>) {
  const { params } = await contextPromise;
  const { id } = await params;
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
  } catch (error: any) {
    return NextResponse.json({ error: error?.message ?? String(error) }, { status: 500 });
  }
}
