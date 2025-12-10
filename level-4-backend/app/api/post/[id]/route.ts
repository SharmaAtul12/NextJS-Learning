import { NextRequest, NextResponse } from "next/server";

interface paramsType {
  params : {id : string}
}

// Dynamic Route
export async function GET(request: NextRequest, {params}: paramsType) {
  const id = params.id // or const {id} = params 
  return NextResponse.json({postID: id})
}