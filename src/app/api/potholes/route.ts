// src/app/api/potholes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const potholesCollection = db.collection("potholes");
    const data = await request.json();

    // Insert & override reportedAt and set reportCount: 1 on creation
    const pothole = {
      ...data,
      reportedAt: new Date().toISOString(),
      reportCount: 1,
    };
    const result = await potholesCollection.insertOne(pothole);
    return NextResponse.json(
      { message: "Pothole reported successfully", id: result.insertedId },
      { status: 201 },
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Error reporting pothole:", msg);
    return NextResponse.json(
      { message: "Failed to report pothole" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const db = await getDatabase();
    const potholesCollection = db.collection("potholes");
    const potholes = await potholesCollection.find().toArray();
    return NextResponse.json(potholes);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Error fetching potholes:", msg);
    return NextResponse.json(
      { message: "Failed to fetch potholes" },
      { status: 500 },
    );
  }
}
