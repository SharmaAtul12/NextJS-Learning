// Query Parameter with NextRequest ==> /api/search?q=next.js

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Syntax To Get Query Param 
  let queryParam = request.nextUrl.searchParams.get("q");
  return NextResponse.json({Query : queryParam}) 
}