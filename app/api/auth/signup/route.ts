import { connectDB } from "@/lib/db"; // REMOVE the curly braces
import User from "@/models/User"; 
import bcrypt from "bcryptjs";    
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    // 1. Parse data with a fallback to prevent crashing on empty requests
    const body = await req.json().catch(() => ({}));
    const { name, email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // 2. Open database connection
    await connectDB();

    // 3. Check for existing user
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists with this email" }, { status: 400 });
    }

    // 4. Secure the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 5. Create the user in MongoDB
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    return NextResponse.json(
      { message: "User created successfully!", userId: newUser._id }, 
      { status: 201 }
    );

  } catch (error: unknown) {
    // We cast it to Error so we can safely access .message
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    
    console.error("SIGNUP_ERROR:", error);
    
    return NextResponse.json(
      { error: errorMessage }, 
      { status: 500 }
    );
  }
}