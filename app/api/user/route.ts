import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const POST = async (req: Request, res: Response) => {
  const body = await req.json();
  const user = await prisma.user.create({
    data: {
      todo: body.todo,
    },
  });
  return NextResponse.json(user);
};
export const GET = async (req: Request, res: Response) => {
  const todo = await prisma.user.findMany();
  return NextResponse.json(todo);
};
export const DELETE = async (req: Request, res: Response) => {
  const body = await req.json();
  const todo = await prisma.user.delete({
    where: {
      id: body.id,
    },
  });
  return NextResponse.json(todo);
};

export const PUT = async (req: Request, res: Response) => {
  const body = await req.json();
  const editTask = await prisma.user.update({
    where: {
      id: body.id,
    },
    data: {
      todo: body.todo,
    },
  });
  return NextResponse.json(editTask);
};
