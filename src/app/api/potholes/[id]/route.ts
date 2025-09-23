import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const db = await getDatabase();
    const potholesCollection = db.collection("potholes");
    const id = (await context.params).id;

    const body = await request.json();

    // Only allow { fixed: true } update
    const result = await potholesCollection.updateOne(
      { id }, 
      { $set: { fixed: body.fixed === true } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { message: "Pothole not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ message: "Pothole marked fixed" });
  } catch (error) {
    console.error("Error marking pothole as fixed:", error);
    return NextResponse.json(
      { message: "Failed to mark pothole as fixed" },
      { status: 500 },
    );
  }
}
