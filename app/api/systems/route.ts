import { NextResponse } from "next/server";
import { systems } from "@/lib/store";

export async function GET() {
  return NextResponse.json(systems);
}
