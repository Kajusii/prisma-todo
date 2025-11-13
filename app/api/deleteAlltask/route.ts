import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const DELETE = async (req: Request, res: Response) => {
  const deleteAlltask = await prisma.user.deleteMany();
  return NextResponse.json(deleteAlltask);
};
