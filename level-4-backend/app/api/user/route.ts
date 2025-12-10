import { NextResponse, NextRequest } from "next/server";

export async function GET() {
  return NextResponse.json({name: "Atul", age : 20})
}

export async function POST(request: NextRequest) {

}
