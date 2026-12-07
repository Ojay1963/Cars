import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/schemas/auth";
import { Prisma } from "@prisma/client";
import { createLocalUser } from "@/lib/local-accounts";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid registration payload.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV !== "development") return NextResponse.json({ error: "Account creation is unavailable because the database is not configured." }, { status: 503 });
    try {
      const user = await createLocalUser({ name: parsed.data.name, email: parsed.data.email.toLowerCase(), passwordHash: await bcrypt.hash(parsed.data.password, 12), role: parsed.data.role });
      return NextResponse.json({ ok: true, user: { id: user.id, email: user.email, role: user.role } }, { status: 201 });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "EEXIST") return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
      console.error("Local account registration failed", error);
      return NextResponse.json({ error: "Could not create the local account." }, { status: 503 });
    }
  }

  try {
  const existingUser = await prisma.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() }
  });

  if (existingUser) {
    return NextResponse.json(
      { error: "An account with that email already exists." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash,
      role: parsed.data.role
    },
    select: {
      id: true,
      email: true,
      role: true
    }
  });

  return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
    }
    console.error("Account registration failed", error);
    return NextResponse.json(
      { error: "Account creation is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }
}
