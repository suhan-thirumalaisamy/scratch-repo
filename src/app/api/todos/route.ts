import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { TodoSchema } from '@/lib/validation';

export async function GET() {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(todos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = TodoSchema.parse(body);

    const todo = await prisma.todo.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        status: validatedData.status,
        expectedCompletionTime: validatedData.expectedCompletionTime
          ? new Date(validatedData.expectedCompletionTime)
          : null,
      },
    });

    return NextResponse.json(todo, { status: 201 });
  } catch (error) {
    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: 'Failed to create todo' },
      { status: 400 }
    );
  }
}
