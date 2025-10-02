// app/api/users/route.ts
import { NextResponse } from "next/server";
import dbConnect from "../../lib/moongose";
import User from "../../models/user";

export async function GET(req: Request) {
  try {
    await dbConnect();
    const users = await User.find().lean();
    return NextResponse.json({ success: true, data: users }, { status: 200 });
  } catch (error) {
    console.error("GET /api/users error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  // opción útil para crear un user desde Postman
  try {
    const body = await req.json();
    await dbConnect();
    const newUser = await User.create(body);
    return NextResponse.json({ success: true, data: newUser }, { status: 201 });
  } catch (error) {
    console.error("POST /api/users error:", error);
    return NextResponse.json({ success: false, message: "Creation failed" }, { status: 500 });
  }
}
